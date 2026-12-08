// import { loadNumberPerRow } from "../../dataUtils.js";

// export function part2(dataPath: string): number {
//   const data = loadNumberPerRow(dataPath);
//   const counts: Record<number, number> = {};

//   for (let nr of data) {
//     if (!counts[nr]) {
//       counts[nr] = 1;
//     } else {
//       counts[nr]++;
//     }
//   }

//   const tuples = Object.entries(counts);
//   tuples.sort((a, b) => a[1] - b[1]);

//   const result =
//     Number(tuples[0][0]) * Number(tuples[1][0]) * Number(tuples[2][0]);

//   return result;
// }
