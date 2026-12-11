import { z } from "zod";

export const JobSourceSchema = z.enum(["greenhouse" , "lever" , "ashby", "remotive"]);

export const JobSchema = z.object({
    id: z.string(),
    source: JobSourceSchema,
    company: z.string(),
    title: z.string(),
    location: z.string(),
    remote: z.boolean(),
    url: z.url(),
    applyUrl: z.url(),
    description: z.string(),
    postedAt: z.string().optional(),
});

export type Job = z.infer<typeof JobSchema>;

export const JobStatusSchema = z.enum([
    "new", "shortListed","drafted",
    "filled", "applied", "skipped",
    "expired",
]);
export type JobStatus = z.infer<typeof JobStatusSchema>;

export const TrackedJobSchema = z.object({
    job: JobSchema,
    score: z.number().min(0).max(100),
    reasons: z.array(z.string()),
    status: JobSourceSchema,
    firstSeen: z.string(),
    updatedAt: z.string(),
});

export type TrackedJob = z.infer<typeof TrackedJobSchema>;