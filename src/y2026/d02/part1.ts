import { loadRaw, loadLines, loadNumberPerRow } from "../../dataUtils.js";

function parseDataEntry(entry: string): number {
  console.log(`Parsing entry: ${entry}`);

  return -1;
}

export function part1(dataPath: string): number {
  let result = -1;

  for (let entry of loadLines(dataPath)) {
    result = parseDataEntry(entry);
  }

  return result;
}
