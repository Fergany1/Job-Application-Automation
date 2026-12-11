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

console.log(htmlToText("&lt;p&gt;Hello &amp;amp; welcome&lt;/p&gt;"));