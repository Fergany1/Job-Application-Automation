import { z } from "zod";
import { JobSchema } from "../types/index.js";
import type { Job } from "../types/index.js";

const RawJobSchema = z.object({
    id: z.number(),
    title: z.string(),
    location: z.object({ name: z.string() }).nullish(),
    absolute_url: z.url(),
    content: z.string().optional(),
    updated_at: z.string().optional()
})

export function htmlToText( html: string): string{
    return html
    .replaceAll('&lt;' , '<')
    .replaceAll('&gt;' , '>')
    .replaceAll('&quot;' , '"')
    .replaceAll('&#39;' , "'")
    .replaceAll('&nbsp;' , " ")
    .replaceAll('&amp;' , "&")
    .replace(/<(br|\/p|\/li|\/h[1-6]\s*\/?)>/gi , "\n")
    .replace(/<[^>]*>/g , " ")
    .replace(/<[ \t]+>/g , " ")
    .replace(/\n\s*\n+/g , "\n")
    .trim();
}

export async function fetchGreenhouse(token: string): Promise<Job[]> {
    const url = `https://boards-api.greenhouse.io/v1/boards/${token}/jobs?content=true`;
    const res = await fetch(url , { signal: AbortSignal.timeout(15_000)});

    if(!res.ok){
        throw new Error(`Greenhouse: "${token}" returned HTTP ${res.status}`)
    }

    const body = z.object({ jobs: z.array(z.unknown()) }).safeParse(await res.json());

    if(!body.success){
        throw new Error(`Greenhouse: "${token}" returned an unexpected shape `);
    }

    const jobs: Job[] = [];
    for(const item of body.data.jobs) {
        const raw = RawJobSchema.safeParse(item)
        if(!raw.success){
            console.warn(`[Greenhouse: ${token}] Skipped A Job`);
            continue;
        }

        const r = raw.data;
        const location = r.location?.name ?? "Unknown";

        const normalized = JobSchema.safeParse({
            id: `greenhouse:${token}:${r.id}`,
            source: 'greenhouse',
            company: token,
            location,
            title: r.title,
            remote: /remote/i.test(location),
            url: r.absolute_url,
            applyUrl: r.absolute_url,
            description: htmlToText(r.content ?? ""),
            ...(r.updated_at ? { postedAt: r.updated_at } : {}),
        });  

        if(normalized.success) jobs.push(normalized.data)
        else console.warn(`[greenhouse: ${token}] skipped a Job ${r.id}` , normalized.error.issues)
    }

    return jobs

}