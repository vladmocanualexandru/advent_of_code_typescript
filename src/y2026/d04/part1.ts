/*
  The goal is to iterate through the data codes and find the shortest sequence of characters that repeated generates the given code.
  The solution is to assume the pattern is a single character long - the first character in the code. If this assumption fails, by checking the other characters,
  then increase the initial pattern lenght (first 2 characters, then first 3 characters, etc). Once a pattern is found, that is the answer.

  Algorithm steps:
    START - initialize RESULT with 0
     1. Iterate through all code, select current code (CODE) - if none remaining, go to STOP
     2. Initialize SIZE with 0
     3. Increase SIZE by 1
     3. Initialize INSTRUCTION with CODE[0:SIZE] (assume the pattern is actually the first SIZE characters of CODE)
     4. Split CODE[SIZE:...] into SIZE chunks (CHUNK) and check for matches with INSTRUCTION + replace INSTRUCTION ? chars with CHUNK letters if present on same positions;  
     5. If characters on the same position in CHUNK and INSTRUCTION do not match (excluding ?), the instruction is invalid; go to #3
     6. Add SIZE to RESULT, go to #1
    STOP - show RESULT
*/

function buildInstruction(instruction: string, code: string) : string|null {
  let instructionChars : string[] = instruction.split('');

  for (let i = 0; i < code.length; i++) {
    if (instructionChars[i] === '?') {
      instructionChars[i] = code[i];
    } else if (code[i] != '?' && instructionChars[i]!=code[i]) {
      return null;
    }
  }

  return instructionChars.join('');
}

export function solution(data: any): any {
  let result = 0;

  for (const code of data) {

    for (let instSize = 1; instSize <=code.length; instSize++) {
       let instruction = code.slice(0, instSize);

       for (let i = instSize; i<code.length; i+=instSize) {
         instruction = buildInstruction(instruction, code.slice(i, i+instSize));
         if (instruction === null) {
           break;
         }
       }

       if (instruction !== null) {
          result += instSize;
          break;
       }
    }

  }

  return result;
}
