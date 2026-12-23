import { z } from "zod";
import { htmlToText } from "../utils/htmlToText.js";
import type { Job } from "../types/index.js";
import { JobSchema } from "../types/index.js";


const RawLeverSchema = z.object({
    id: z.string(),
    text: z.string(),
    categories: z.object({
        location: z.string().optional(),
    }).nullish(),
    hostedUrl: z.url(),
    applyUrl: z.url(),
    workplaceType: z.string().optional(),
    descriptionPlain: z.string().optional(),
    additionalPlain: z.string().optional(),
    createdAt: z.number().optional(),
    lists: z.array(z.object({ text: z.string() , content: z.string() })).optional(),
});

export async function fetchLever(slug: string): Promise<Job[]>{
    const url = `https://api.lever.co/v0/postings/${slug}?mode=json`;
    const res = await fetch(url ,{ signal: AbortSignal.timeout((15_000))});

    if(!res.ok) {
        throw new Error(`Lever: ${slug} Returned HTTP ${res.status}`)
    }

    const body = z.array(z.unknown()).safeParse(await res.json());
    if(!body.success){
        throw new Error (`Lever: ${slug} Returned an Unexpected Shape`)
    }

    
    const jobs: Job[] = [];
    for(const item of body.data){
        const job = leverToJob(item, slug);
        if(job) jobs.push(job)
    }
    return jobs
}

export function leverToJob(item: unknown, slug: string): Job | null{
        const raw = RawLeverSchema.safeParse(item)
        if(!raw.success){
            console.warn(`[Lever: ${slug}] Skipped A Job`, raw.error.issues);
            return null;
        }
    
        const r = raw.data;
        const location = r.categories?.location ?? "unknown";
    
        const listsText = (r.lists ?? [])
            .map((l) => `${l.text}\n${htmlToText(l.content)}`)
            .join("\n\n");
    
        const description = [r.descriptionPlain, listsText , r.additionalPlain]
            .filter(Boolean)
            .join("\n\n");
    
        const normalized = JobSchema.safeParse({
            id: `lever:${slug}:${r.id}`,
            source: 'lever',
            company: slug,
            location,
            title: r.text,
            remote: r.workplaceType === "remote" || /remote/i.test(location),
            url: r.hostedUrl,
            applyUrl: r.applyUrl,        
            description,
            ...(r.createdAt !== undefined
                ? { postedAt: new Date(r.createdAt).toISOString() }
                : {}),    
        });
    
        if(!normalized.success){ 
            console.warn(`[Lever: ${slug}] Skipped A Job ${r.id}`, normalized.error.issues)
            return null
        }
    return normalized.data
}