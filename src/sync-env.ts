import { readFileSync } from "node:fs";
const url = process.argv[2] ?? "http://127.0.0.1/env.json";
const maxLines = Number(process.env.MAX_LINES ?? 25);
const existing = new Set(readFileSync(".env.example", "utf8").split("\n").map((l) => l.split("=")[0]));
async function main() {
  const keys = (await fetch(url).then((r) => r.json())) as string[];
  keys.filter((k) => !existing.has(k)).slice(0, maxLines).forEach((k) => console.log(`${k}=`));
}
main();