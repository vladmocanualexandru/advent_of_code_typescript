// import { loadLines } from "../../dataUtils.js";

// const WRONG_RESULTS_TOO_HIGH: number[] = [5582];

// /*
//   To achieve max robot distance:
//   - count all colors in the instruction set
//   - all Red (starting position) commands are computed first (+6 each)
//   - choose Violet (the furthest away from Red) (+5)
//   - all (except the first) Violet commands are computed next (+6 each)
//   - choose Blue (the furthest away from Violet) (+5)
//   - all (except the first) Blue commands are computed next (+6 each)
//   - choose Green (the furthest away from Blue) (+5)
//   - all (except the first) Green commands are computed next (+6 each)
//   - choose Yellow (the furthest away from Green) (+5)
//   - all (except the first) Yellow commands are computed next (+6 each)
//   - choose Orange (the furthest away from Yellow) (+5)
//   - all (except the first) Orange commands are computed next (+6 each)
// */

// function parseDataEntry(entry: string): number {
//   console.log(`Parsing entry: ${entry}`);

//   // Calculate color counts
//   let counts: Record<string, number> = {};
//   for (let color of entry) {
//     if (!counts[color]) {
//       counts[color] = 1;
//     } else {
//       counts[color]++;
//     }
//   }

//   // Process colors in reverse order (to maximize distance between them)
//   const order = ["r", "v", "b", "g", "y", "o"];
//   let result = 0;

//   // All red colors are processed, as we start on Red
//   if (counts["r"]) {
//     result = 6 * counts["r"];
//   }

//   let offset = 0; // Keeps track of the number of missed colors (when a color is missing, switching to the next one reduces the distance)
//   for (let orderColor of order.slice(1)) {
//     if (counts[orderColor]) {
//       // If the set contains the current color in the order, process all colors (-1 as the first is used to switch to this color) + add switching distance (5 - offset)
//       result += 6 * (counts[orderColor] - 1) + (5 - offset);
//       offset = 0; // Reset the offset
//     } else {
//       // Missing color, increase the offset - switching to the next color will bring less distance due to the missed color
//       offset++;
//     }
//   }

//   console.log(`Parsed result: ${result}`);
//   return result;
// }

// export function part2(dataPath: string): number {
//   let result = -1;

//   const data: string | string[] = loadLines(dataPath) as string[];

//   for (const entry of Array.isArray(data) ? data : [data]) {
//     result = parseDataEntry(entry);

//     if (WRONG_RESULTS_TOO_HIGH.includes(result)) {
//       console.log(`WRONG RESULT - Too high!`);
//     }
//   }

//   return result;
// }
