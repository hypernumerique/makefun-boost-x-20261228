import { readFileSync } from "node:fs";
const posts: string[] = JSON.parse(readFileSync("POSTS.json", "utf8"));
console.log(`The make.fun Boost X round of 28 December 2026 lists ${posts.length} post(s).`);
for (const link of posts) console.log(`- ${link}`);
