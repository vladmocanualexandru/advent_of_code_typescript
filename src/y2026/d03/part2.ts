// import { loadRaw, loadLines, loadNumberPerRow } from "../../dataUtils.js";

// /*
//   In order to calculate all rotated squares in the matrix, all # cells will be analysed, with the exception of the bottom-right corner (as 1x1 squares are not allowed). Each analysed cell is considered to be a first starting corner of the square.
//   Will proceed to find the next corner in the matrix defined by removing the left and top parts of the starting corner's position. For every candidate, 2 deltas will be calculated based on the differences between coordinates.
//   Using these delta values, it's possible to check if the remaining two corners of the rotated square are within bounds and contain #.
//   Algorithm steps:
//     START
//     1. Initialize the RESULT with 0
//     2. Iterate through all lines, except the last one; if no more lines, STOP
//     3. Iterate through all columns, except the last one; if no more cells go to #2
//     4. If the current cell contains no #, go to #3
//     5. A possible starting corner (START) of a rotatable square has been found
//     6. Find a possible next corner (NEXT) within the submatrix with the top left corner being STARTx+1, STARTy - if there is no such thing, go to #3
//     7. Calculate delta values D1 = NEXTy-STARTy, D2 = NEXTx-STARTx
//     8. Remaining two corners have coordinates (NEXTx-D1, NEXTy+D2) and (STARTx-D1, STARTy+D2); check if they are within bounds and contain #; if not, go to #3
//     9. Increase RESULT, go to #3
//     STOP
// */

// function getPOIs(startY:number, startX:number, matrix: string[]): [number, number][] {
//   const pois: [number, number][] = [];
  
//   for (let y = startY; y<matrix.length; y++) {
//     for (let x = startX+1; x<matrix[y].length; x++) {
//       if (matrix[y][x] === '#') {
//         pois.push([y, x]);
//       }
//     }
//   }
  
//   return pois;
// }

// function processData(matrix: string[]): void {
//   let result = 0;

//   const povs = getPOIs(0, -1, matrix);

//   for (const [povY, povX] of povs) {
//     const pois = getPOIs(povY, povX, matrix);
    
//     for (const [poiY, poiX] of pois) {
//       const d1 = poiY - povY;
//       const d2 = poiX - povX;

//       if (
//         poiY+d2<matrix.length && 
//         poiX-d1>=0 && 
//         matrix[poiY+d2][poiX-d1] === '#' && 
//         povY+d2<matrix.length && 
//         povX-d1>=0 && 
//         matrix[povY+d2][povX-d1] === '#') {

//         result++;

//       }
//     }

//   }

//   console.log(`Result: ${result}`);

// }

// export function part2(dataPaths: string[]): void {

//   const dataSet = loadLines(dataPaths);

//   for (const dataIndex in dataSet) {
//     const data = dataSet[dataIndex];

//     console.log(`\nIteration #${dataIndex}`);
//     console.log(data);

//     processData(data);
//   }
// }
