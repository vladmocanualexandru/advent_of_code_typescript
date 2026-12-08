// import { part1 as part1_2026_d01 } from "./y2026/d01/part1.js";
// import { part2 as part2_2026_d01 } from "./y2026/d01/part2.js";
// import { part1 as part1_2026_d02 } from "./y2026/d02/part1.js";
// import { part2 as part2_2026_d02 } from "./y2026/d02/part2.js";
import { part1 as part1_2026_d03 } from "./y2026/d03/part1.js";
import { part2 as part2_2026_d03 } from "./y2026/d03/part2.js";
import { part1 as part1_2026_d04 } from "./y2026/d04/part1.js";
import { part2 as part2_2026_d04 } from "./y2026/d04/part2.js";

type SolutionFunction = (dataPath: string[]) => void;

export const SOLUTION_MAPPING: Record<string, SolutionFunction> = {
  // "y2026/d01/part1": part1_2026_d01,
  // "y2026/d01/part2": part2_2026_d01,
  // "y2026/d02/part1": part1_2026_d02,
  // "y2026/d02/part2": part2_2026_d02,
  "y2026/d03/part1": part1_2026_d03,
  "y2026/d03/part2": part2_2026_d03,
  "y2026/d04/part1": part1_2026_d04,
  "y2026/d04/part2": part2_2026_d04,
};
