//

import {SetStateAction} from "react";
import {SearchRange} from "/source/api";


export function toLatinNumeral(number: number): string {
  if (number > 0) {
    let result = "";
    let current = number - 1;
    while (true) {
      const remainder = current % 26;
      result = String.fromCharCode(65 + remainder) + result;
      current = Math.floor(current / 26) - 1;
      if (current < 0) {
        break;
      }
    }
    return result;
  } else {
    return "";
  }
}

export function calcRange(page: number, size: number): SearchRange {
  const offset = size * page;
  return {offset, size};
}

export function resolveStateAction<S>(state: SetStateAction<S>, prevState: S): S {
  if (typeof state === "function") {
    const anyState = state as any;
    return anyState(prevState);
  } else {
    return state;
  }
}
