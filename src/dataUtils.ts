import { readFileSync } from "fs";
import { cwd } from "process";
import path from "path";

export function loadRaw(dataPaths: string[]) : string[] {
  const dataSets = [];

  for (const dataPath of dataPaths) {
    dataSets.push(readFileSync(path.join(cwd(), dataPath), "utf8"));
  }

  return dataSets;
}

export function loadLines(dataPaths: string[]) {
  return loadRaw(dataPaths).map((data) => data.split("\n"));
}

export function loadNumberPerRow(dataPaths: string[]) {
  return loadLines(dataPaths).map((lines) => lines.map((line) => Number(line)));
}
