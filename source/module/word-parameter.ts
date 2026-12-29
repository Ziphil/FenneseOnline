//

import {NormalWordParameter, WordIgnoreOptions, WordParameter} from "ogorasso";


export const DEFAULT_WORD_IGNORE_OPTIONS = {
  case: true,
  diacritic: true,
  space: true,
  wave: true
} as const satisfies WordIgnoreOptions;

export const EMPTY_NORMAL_WORD_PARAMETER = new NormalWordParameter("", "both", "prefix", DEFAULT_WORD_IGNORE_OPTIONS);

export function toNormalWordParameter(parameter: WordParameter): NormalWordParameter {
  if (parameter.kind === "normal") {
    return parameter;
  } else {
    return EMPTY_NORMAL_WORD_PARAMETER;
  }
}
