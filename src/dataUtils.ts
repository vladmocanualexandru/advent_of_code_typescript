import { readFileSync } from "fs";
import { cwd } from "process";
import path from "path";

export function loadRaw(dataPath: string) {
  return readFileSync(path.join(cwd(), dataPath), "utf8");
}

export function loadLines(dataPath: string) {
  return loadRaw(dataPath).split("\n");
}

export function loadNumberPerRow(dataPath: string) {
  return loadLines(dataPath).map((line) => Number(line));
}
