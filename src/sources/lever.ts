import { z } from "zod";
import { htmlToText } from "../utils/htmlToText.js";
import type { Job } from "../types/index.js";
import { JobSchema } from "../types/index.js";


const RawLeverSchema = z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    categories: z.object({
        team: z.string().optional(),
        location: z.string().optional(),
    }).nullish(),
    hostedUrl: z.url(),
    applyUrl: z.url(),
    constent: z.string().optional(),
    posteAt: z.date(new Date().toISOString()).optional(),
})

export async function fetchLever(slug: string): Promise< Job[] >{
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
        const raw = RawLeverSchema.safeParse(item)
        if(!raw.success){
            console.warn(`[Lever: ${slug}] Skipped A Job`);
            continue;
        }

        const r = raw.data;
        const location = r.categories?.location ?? "unknown";

        const normalized = JobSchema.safeParse({
            id: `lever:${slug}:${r.id}`,
            source: 'Lever',
            company: slug,
            location,
            text: r.title,
            remote: /remote/i.test(location),
            url: r.hostedUrl,
            applyUrl: r.applyUrl,
            description: r.description,
            
        });

        if(normalized.success) jobs.push(normalized.data)
        else console.warn(`[Lever: ${slug}] Skipped A Job ${r.id}`, normalized.error.issues)
    }

    return jobs
}