// import { loadNumberPerRow } from "../../dataUtils.js";

// export function part1(dataPaths: string[]): number {
//   const dataIterations = loadNumberPerRow(dataPaths);
//   const counts: Record<number, number> = {};

//   for (let nr of data) {
//     if (!counts[nr]) {
//       counts[nr] = 1;
//     } else {
//       counts[nr]++;
//     }
//   }

//   const tuples = Object.entries(counts);
//   tuples.sort((a, b) => b[1] - a[1]);

//   const result =
//     Number(tuples[0][0]) * Number(tuples[1][0]) * Number(tuples[2][0]);

//   return result;
  
// }
