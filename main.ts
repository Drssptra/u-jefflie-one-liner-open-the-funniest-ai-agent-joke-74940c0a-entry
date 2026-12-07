import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `My AI agent doesn't hallucinate — it just confidently cites meetings, emails, and promises from a timeline where I was much more productive.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
