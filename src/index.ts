import { argv } from "process";
import { readConfig, writeConfig } from "./config.js";
import { SOLUTION_MAPPING } from "./aggregator.js";
import fs from "fs";

function main() {
  const args = argv.slice(2);

  let config = readConfig();

  if (args.length > 0) {
    for (let arg of args) {
      if (arg.startsWith("y")) {
        config.year = arg;
      } else if (arg.startsWith("d")) {
        config.day = arg;
      } else if (arg === "part1" || arg === "part2") {
        config.part = arg;
      } else if (arg === "sample" || arg === "input") {
        config.mode = arg;
      }
    }

    writeConfig(config);
  }

  const solutionKey = `${config.year}/${config.day}`;
  const dataPathFolder = `./data/${config.year}/${config.day}`;

  console.log(
    `Running solution for ${solutionKey}/${config.part} with ${config.mode} data...`,
  );

  const solutionFunction = SOLUTION_MAPPING[solutionKey];

  if (solutionFunction) {
    const dataPaths = [];
    
    if (config.mode === "input") {
      dataPaths.push(`${dataPathFolder}/input.data`);
    } else if (config.mode === "sample") {
      fs.readdirSync(dataPathFolder).forEach((file) => {
        if (file.startsWith("sample")) {
          dataPaths.push(`${dataPathFolder}/${file}`);
        }
      });
    }

    solutionFunction(config.part,dataPaths);
  } else {
    console.error(`Solution not found for ${solutionKey}`);
  }
}

main();
