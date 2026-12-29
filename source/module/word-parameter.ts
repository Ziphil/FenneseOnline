//

import {NormalWordParameter, WordIgnoreOptions} from "ogorasso";


export const DEFAULT_WORD_IGNORE_OPTIONS = {
  case: true,
  diacritic: true,
  space: true,
  wave: true
} as const satisfies WordIgnoreOptions;

export function createDefaultWordParameter(): NormalWordParameter {
  return new NormalWordParameter("", "both", "prefix", DEFAULT_WORD_IGNORE_OPTIONS);
}
