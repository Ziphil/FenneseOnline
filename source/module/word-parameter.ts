//

import {WordIgnoreOptions} from "ogorasso";


export const DEFAULT_WORD_IGNORE_OPTIONS = {
  case: true,
  diacritic: true,
  space: true,
  wave: true
} as const satisfies WordIgnoreOptions;
