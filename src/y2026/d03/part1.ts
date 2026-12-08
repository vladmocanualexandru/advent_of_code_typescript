// import { loadLines} from "../../dataUtils.js";

// /*
//   In order to calculate all non rotated squares in the matrix, all # cells will be analysed, with the exception of the bottom-right corner (as 1x1 squares are not allowed).
//   Each analysed cell will be considered as a potential top-left corner of a square, and the next step will be to find a potential top-right corner, on the same line.
//   Once the potential top-right corner has been found, calculate the length of the side of the square and use that to find the remaining 2 corners. 
//   If they are within bounds and contain #, a valid square has been found.

//   Algorithm steps:
//     START
//      1. Initialize the RESULT with 0
//      2. Iterate through all lines, except the last one; if no more lines, STOP
//      3. Iterate through all columns, except the last one; if no more cells go to #2
//      4. If the current cell contains no #, go to #3
//      5. A possible top-left corner (TL) of a square has been found
//      6. Find a possible top-right corner (TR) on the same row - if there is no such thing, go to #3
//      7. Calculate DIST = TRx - TLx
//      8. Check if the bottom-right corner (BR; BRx = TRx, BRy = TRy + DIST) is within bounds and contains #; if not, go to #3
//      9. Check if the bottom-left corner (BL; BLx = TLx, BLy = TLy + DIST) is within bounds and contains #; if not, go to #3
//     10. Increase RESULT, go to #3
//     STOP
// */

// function processData(matrix: string[]): void {
//   let result = 0;

//   for (let y = 0; y<matrix.length-1; y++) {
//     for (let x = 0; x<matrix[y].length-1; x++) {
//       if (matrix[y][x] === '#') {
//         for (let x2=x+1; x2<matrix[y].length; x2++) {
//           if (matrix[y][x2] === '#') {
//             let dist = x2 - x;

//             if (y+dist < matrix.length && matrix[y+dist][x] === '#' && matrix[y+dist][x2] === '#') {
//               result++;
//             }
//           }
//         }
//       }
//     }
//   }

//   console.log(`Result: ${result}`);

// }

// export function part1(dataPaths: string[]): void {

//   const dataSet = loadLines(dataPaths);

//   for (const dataIndex in dataSet) {
//     const data = dataSet[dataIndex];

//     console.log(`\nIteration #${dataIndex}`);
//     console.log(data);

//     processData(data);
//   }
// }
