/*
  The goal is to join all data codes into a single code and find the shortest sequence of characters that repeated generates it. 
  
  The solution identical to part 1 but instead of using multiple codes and adding the length of all instructions, 
  there is only one code and the result is that instruction length.
  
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

  const code = data.join("");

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

  return result;
}
