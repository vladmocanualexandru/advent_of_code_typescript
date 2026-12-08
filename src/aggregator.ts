// import { part1 as part1_2026_d01 } from "./y2026/d01/part1.js";
// import { part2 as part2_2026_d01 } from "./y2026/d01/part2.js";
// import { part1 as part1_2026_d02 } from "./y2026/d02/part1.js";
// import { part2 as part2_2026_d02 } from "./y2026/d02/part2.js";
// import { part1 as part1_2026_d03 } from "./y2026/d03/part1.js";
// import { part2 as part2_2026_d03 } from "./y2026/d03/part2.js";
import { runSolution as runSolution_2026_d04 } from "./y2026/d04/helper.js";
import { runSolution as runSolution_2026_d05 } from "./y2026/d05/helper.js";

type RunSolutionFunction = (part: "part1" | "part2", dataPaths: string[]) => void;

export const SOLUTION_MAPPING: Record<string, RunSolutionFunction> = {
  // "y2026/d01/part1": part1_2026_d01,
  // "y2026/d01/part2": part2_2026_d01,
  // "y2026/d02/part1": part1_2026_d02,
  // "y2026/d02/part2": part2_2026_d02,
  // "y2026/d03/part1": part1_2026_d03,
  // "y2026/d03/part2": part2_2026_d03,
  "y2026/d04": runSolution_2026_d04,
  "y2026/d05": runSolution_2026_d05,
};
