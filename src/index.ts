import { fetchLever } from "./sources/lever.js";

const token = process.argv[2] ?? 'palantir';

try{
    const jobs =await fetchLever(token);
    console.log(`${token}: ${jobs.length} Jobs`);
    
    const frontend = jobs.filter((j) => /\b(front[\s-]?end|react|ui)\b/i.test(j.title));
    const dataAnalsis = jobs.filter((d) => /\b(data[\s-]?analysis|data[\s-]?analytics|data[\s-]?analyst)\b/i.test(d.title))

    for(const j of frontend.slice(0,30)){
        console.log(` -${j.title} | ${j.location} | remote= ${j.remote}`)
    }

    for( const d of dataAnalsis.slice(0,20)){
        console.log(` -${d.title} | ${d.location} | remote= ${d.remote}`)
    }
    console.log(jobs[0]?.description.slice(0, 800));
}catch(err){
    console.error("Fetch Failed , ", err instanceof Error ? err.message : err);
    process.exitCode = 1
}