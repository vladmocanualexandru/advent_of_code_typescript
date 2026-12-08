import { readFileSync } from "fs";
import { cwd } from "process";
import path from "path";

type DataBundle = {
    data: any,
    filename: string
}

export function loadRaw(dataPaths: string[]) : DataBundle[] {
  const dataSets = [];

  for (const dataPath of dataPaths) {
    dataSets.push({
      data: readFileSync(path.join(cwd(), dataPath), "utf8"),
      filename: dataPath
    });
  }

  return dataSets;
}

export function loadLines(dataPaths: string[]) {
  const rawDataSets = loadRaw(dataPaths);
  const dataSets = [];

  for (const rawData of rawDataSets) {
    dataSets.push({
      data: rawData.data.split("\n"),
      filename: rawData.filename
    });
  }

  return dataSets;
}

export function loadNumberPerRow(dataPaths: string[]) {
  const rawDataSets = loadRaw(dataPaths);
  const dataSets = [];

  for (const rawData of rawDataSets) {
    dataSets.push({
      data: rawData.data.split("\n").map(Number),
      filename: rawData.filename
    });
  }

  return dataSets;
}

export function loadTokensPerRow(dataPaths: string[], splitString: string) {
  const rawDataSets = loadRaw(dataPaths);
  const dataSets = [];

  for (const rawData of rawDataSets) {
    dataSets.push({
      data: rawData.data.split("\n").map((line:string) => line.split(splitString)),
      filename: rawData.filename
    });
  }

  return dataSets;
}
