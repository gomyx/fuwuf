// fuwuf - scale guess for measured quantities, in TypeScript
import { readFileSync } from "node:fs";

const NAME = "fuwuf";
const NOUN = "quantity";

export function splitUnits(text: string): string[] {
  return text.split("\n").map((line) => line.trim()).filter((line) => line !== "");
}

const USAGE = "usage: fuwuf [options] <file>";

function readSource(path: string): string {
  return readFileSync(path, "utf8");
}

export function run(args: string[]): number {
  const paths: string[] = [];
  for (const arg of args) {
    if (arg.startsWith("-")) {
      console.error(`${NAME}: unknown option ${arg}`);
      return 2;
    }
    paths.push(arg);
  }
  if (paths.length !== 1) {
    console.error(USAGE);
    return 2;
  }
  let text: string;
  try {
    text = readSource(paths[0]);
  } catch (exc) {
    console.error(`${NAME}: cannot read ${paths[0]}: ${(exc as Error).message}`);
    return 2;
  }
  const units = splitUnits(text);
  console.log(`${NAME}: ${units.length} ${NOUN}(s) read from ${paths[0]}`);
  return 0;
}

if (/[\\/]index\.ts$/.test(process.argv[1] ?? "")) {
  process.exitCode = run(process.argv.slice(2));
}
