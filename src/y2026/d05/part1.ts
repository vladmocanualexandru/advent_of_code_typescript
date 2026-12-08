/*
  No clever logic here - just implement the button pressing logic and then calculate all permutations of the available buttons
  and press them in sequence.

  All single button presses are started from "0", subsequent presses build on the previous state, analysing the state values after two
  button presses and three button presses.

  Unique state values are added to form the final result.

  Algorithm steps:
    START - initialize RESULT with 0
     1. Consider the available buttons (BUTTONS)
     2. Iterate INDEX1 from 0 to button length - 1 - when done, go to STOP
     3. Initialize STATE1 with value of ("0" + press BUTTONS[INDEX1]) - if state value is unique, add to RESULT
     4. Iterate INDEX2 from 0 to button length - 1 - when done, go to #2
     5. Initialize STATE2 with value of (STATE1 + press BUTTONS[INDEX2]) - if state value is unique, add to RESULT
     6. Iterate INDEX3 from 0 to button length - 1 - when done, go to #4
     7. Initialize STATE3 with value of (STATE2 + press BUTTONS[INDEX3]) - if state value is unique, add to RESULT
    STOP - show RESULT
*/

function pressButton(state:string, command:string) {
  command = command.slice(1,-1);
  if (state != "0") {
    if (command === "bksp") {
      state = state.slice(0, -1);
      if (state === "") {
        state = "0";
      }
    } else if (command === "oct") {
      state = Number(state).toString(8);
    } else if (command.startsWith("*")) {
      state = (Number(state) * Number(command.slice(1))).toString();
    } else if (command.startsWith("/")) {
      state = ((Number(state) / Number(command.slice(1)))|0).toString();
    }
  }

  if (command.includes("->")) {
    const tkns = command.split("->");
    state = state.replaceAll(tkns[0], tkns[1]);
  } else {
    const digit = Number(command);
    if (!isNaN(digit)) {
      state = (Number(state) * 10 + digit).toString();
    }
  }

  return state;
}

function adjustResult(valueSet:Set<number>, state:string, result:number) {
    let value = Number(state);

    if (!valueSet.has(value)) {
      valueSet.add(value);
      result += value;
    }

    return result;
}

export function solution(data: any): any {
  let result = 0;

  const availableButtons = data[0];
  let valueSet = new Set<number>();

  for (let i=0; i<availableButtons.length; i++) {
    let state1 = pressButton("0", availableButtons[i]);

    result = adjustResult(valueSet, state1, result);

    for (let j=0; j<availableButtons.length; j++) {
      let state2 = pressButton(state1, availableButtons[j]);

      result = adjustResult(valueSet, state2, result);

      for (let k=0; k<availableButtons.length; k++) {
        const state3 = pressButton(state2, availableButtons[k]);

        result = adjustResult(valueSet, state3, result);
      }
    }
  }

  return result;
}
