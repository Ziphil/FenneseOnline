//

import {useSuspenseQuery} from "@tanstack/react-query";
import {NormalWordParameter, SearchResult, Word, WordMatch} from "ogorasso";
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

export function useSearchWords(parameter: NormalWordParameter, range: SearchRange): WithSize<SearchResult<Word, WordMatch>> {
  const {data} = useSuspenseQuery({
    queryKey: ["searchWords", parameter.text, parameter.mode, parameter.type, parameter.ignoreOptions, range.offset, range.size],
    queryFn: () => searchWords(parameter, range)
  });
  return data;
}
