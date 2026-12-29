//

import {Dictionary, NormalWordParameter, SearchResult, Word, WordMatch, readDictionary} from "ogorasso";
import {SearchRange, WithSize} from "/source/api/type";
import {DICTIONARY_URL} from "/source/variable";


let dictionary = null as Dictionary | null;

export async function loadDictionary(): Promise<void> {
  const response = await fetch(DICTIONARY_URL);
  if (response.ok) {
    const jsonString = await response.text();
    const nextDictionary = readDictionary(jsonString);
    nextDictionary.preprocess();
    dictionary = nextDictionary;
  } else {
    throw new Error(`failed to load dictionary: ${response.status}`);
  }
}

export async function searchWords(parameter: NormalWordParameter, range: SearchRange): Promise<WithSize<SearchResult<Word, WordMatch>>> {
  if (dictionary !== null) {
    const allResults = dictionary.searchWords(parameter);
    const results = allResults.slice(range.offset, range.offset + range.size);
    return [results, allResults.length];
  } else {
    throw new Error("dictionary not loaded");
  }
}
