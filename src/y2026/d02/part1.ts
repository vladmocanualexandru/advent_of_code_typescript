// import { loadLines } from "../../dataUtils.js";
// import { negativeModulo } from "../../mathUtils.js";

// /*
//   In order to calculate the distanc the robot travels, we will add the individual distance between colors:
//   - set currentColor to Red
//   - loop through the colors in the instruction set -> nextColor
//   - if nextColor is the same as current color, +6
//   - else, +negativeModulo(nextColor-currentColor, 6); currentColor = nextColor
// */

// const COLOR_DISTANCE_MAP: Record<string, number> = {
//   r: 0,
//   o: 1,
//   y: 2,
//   g: 3,
//   b: 4,
//   v: 5,
// };

// function parseDataEntry(entry: string): number {
//   console.log(`Parsing entry: ${entry}`);

//   let currentIndex = 0;
//   let result = 0;

//   for (let char of entry) {
//     let nextIndex = COLOR_DISTANCE_MAP[char];

//     if (nextIndex != currentIndex) {
//       result += negativeModulo(nextIndex - currentIndex, 6);
//       currentIndex = nextIndex;
//     } else {
//       result += 6;
//     }
//   }

//   console.log(`Parsed result: ${result}`);

//   return result;
// }

// export function part1(dataPath: string): number {
//   let result = -1;

//   const data: string | string[] = loadLines(dataPath) as string[];

//   for (const entry of Array.isArray(data) ? data : [data]) {
//     result = parseDataEntry(entry);
//   }

//   return result;
// }
