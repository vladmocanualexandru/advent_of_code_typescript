import { loadRaw, loadLines, loadNumberPerRow } from "../../dataUtils.js";

function processData(data: any): void {
  let result = 0;

  console.log('Processing:', data);

  console.log(`Result: ${result}`);

}

export function part1(dataPaths: string[]): void {

  const dataSet = loadRaw(dataPaths);

  for (const dataIndex in dataSet) {
    const data = dataSet[dataIndex];

    console.log(`\nIteration #${dataIndex}`);
    console.log(data);

    processData(data);
  }
}
