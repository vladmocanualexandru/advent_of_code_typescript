import { part1 as part1_2026_d01 } from "./y2026/d01/part1.js";
import { part2 as part2_2026_d01 } from "./y2026/d01/part2.js";

type SolutionFunction = (mode: string) => number;

export const SOLUTION_MAPPING: Record<string, SolutionFunction> = {
  "y2026/d01/part1": part1_2026_d01,
  "y2026/d01/part2": part2_2026_d01
};