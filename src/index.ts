import { JobSchema } from "./types/index.js";

const good = {
    id: 'greenhouse:123',
    source: 'greenhouse',
    company: 'Acme',
    title: 'Fontend Developer',
    location: 'Remote',
    reomte: true,
    url: "https://example.com/jobs/123",
    applyUrl: "https://example.com/jobs/123/apply",
    description: "Build React apps.",
};

const bad = { ...good, url: "not-a-url", remote:"yes"};

for (const [label, data] of [["good", good], ["bad", bad]] as const){
    const result = JobSchema.safeParse(data);
    console.log(label, "->" , result.success ? 
        "valid" :
        result.error.issues.map((i) =>
            `${i.path.join(".")}: ${i.message}`))
}