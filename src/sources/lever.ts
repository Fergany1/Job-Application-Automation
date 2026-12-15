import z from "zod";
import { htmlToText } from "../utlis/htmlToText.js";
import type { Job } from "../types/index.js";

const RawLeverSchema = z.object({
    id: z.number(),
    title: z.string(),
    location: z.string(),
    absolute_url: z.url(),
    constent: z.string().optional(),
    update_at: z.string().optional(),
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
    for(const item of body.data.)
}