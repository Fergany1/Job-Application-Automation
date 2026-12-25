import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { leverToJob } from "../src/sources/lever.js";

type Raw = Record<string , unknown>;

const samples = JSON.parse(
    await readFile(new URL("./fixtures/lever.sample.json", import.meta.url), "utf8"),
) as Raw[];

test("a normal Palantire Job Becomes a Job" , () => {
    const job = leverToJob(samples[0] , "palantir");
    assert.ok(job);
    assert.equal(job.source,"lever")
})

