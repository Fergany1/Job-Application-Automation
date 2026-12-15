import { fetchGreenhouse } from "./sources/greenhouse.js";

const token = process.argv[2] ?? 'stripe';

try{
    const jobs =await fetchGreenhouse(token);
    console.log(`${token}: ${jobs.length} Jobs`);
    
    const frontend = jobs.filter((j) => /\b(front[\s-]?end|react|ui)\b/i.test(j.title));
    const dataAnalsis = jobs.filter((d) => /\b(data[\s-]?analysis|data[\s-]?analytics|data[\s-]?analyst)\b/i.test(d.title))

    for(const j of frontend.slice(0,20)){
        console.log(` -${j.title} | ${j.location} | remote= ${j.remote}`)
    }

    for( const d of dataAnalsis.slice(0,20)){
        console.log(` -${d.title} | ${d.location} | remote= ${d.remote}`)
    }
}catch(err){
    console.error("Fetch Failed , ", err instanceof Error ? err.message : err);
    process.exitCode = 1
}