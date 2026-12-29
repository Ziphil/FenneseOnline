//

import {useSuspenseQuery} from "@tanstack/react-query";
import {SearchResult, Word, WordMatch, WordParameter} from "ogorasso";
import {SearchRange, WithSize, loadDictionary, searchWords} from "/source/api";


export function useLoadDictionary(): void {
  useSuspenseQuery({
    queryKey: ["loadDictionary"],
    queryFn: async () => {
      await loadDictionary();
      return null;
    }
  });
}

export function useSearchWords(parameter: WordParameter, range: SearchRange): WithSize<SearchResult<Word, WordMatch>> {
  const {data} = useSuspenseQuery({
    queryKey: ["searchWords", ...getWordParameterKey(parameter), range.offset, range.size],
    queryFn: () => searchWords(parameter, range)
  });
  return data;
}

function getWordParameterKey(parameter: WordParameter): Array<unknown> {
  if (parameter.kind === "normal") {
    return [parameter.kind, parameter.text, parameter.mode, parameter.type, parameter.ignoreOptions];
  } else {
    return [parameter.kind, parameter.number];
  }
}
