import { loadTokensPerRow} from "../../dataUtils.js";
import { solution as part1Solution } from "./part1.js";
import { solution as part2Solution } from "./part2.js";

export function runSolution(part: "part1"|"part2", dataPaths: string[]) {
    const dataSet = loadTokensPerRow(dataPaths, " ");

    for (const dataIndex in dataSet) {
        const dataBundle = dataSet[dataIndex];

        const data = dataBundle.data;
        const filename = dataBundle.filename;

        console.log(`\nIteration #${dataIndex} - ${filename}`);
        console.log(data.slice(0,100));

        const result = part === "part1"? part1Solution(data) : part2Solution(data);
        
        console.log(`Result: ${result}\n`);
    }
   
}