//

import {ExactWordParameter, NormalWordParameter, WORD_MODES, WORD_TYPES, WordMode, WordParameter, WordType} from "ogorasso";
import {ReactElement, useCallback} from "react";
import {Pagination} from "/source/component/atom/pagination";
import {SearchWordForm} from "/source/component/compound/search-word-form";
import {WordList} from "/source/component/compound/word-list";
import {create} from "/source/component/create";
import {useSearchWords} from "/source/hook/dictionary";
import {Search, useSearchQuery} from "/source/hook/search";
import {useTrans} from "/source/hook/translation";
import {DEFAULT_WORD_IGNORE_OPTIONS} from "/source/module/word-parameter";
import {calcRange} from "/source/util/misc";


export const TopPage = create(
  require("./top-page.scss"), "TopPage",
  function ({
  }: {
  }): ReactElement {

    const {transNumber} = useTrans("topPage");

    const [query, setQuery] = useSearchQuery({serializeQuery, deserializeQuery});
    const [results, total] = useSearchWords(query.parameter, calcRange(query.page, PAGE_SIZE));

    const handleParameterCommit = useCallback(function (parameter: WordParameter): void {
      setQuery({parameter, page: 0});
    }, [setQuery]);

    const handlePageSet = useCallback(function (page: number): void {
      setQuery({parameter: query.parameter, page});
      window.scrollTo({top: 0});
    }, [query.parameter, setQuery]);

    return (
      <div styleName="root">
        <SearchWordForm parameter={query.parameter} onParameterCommit={handleParameterCommit}/>
        <div styleName="main">
          <WordList results={results}/>
        </div>
        <Pagination styleName="pagination" page={query.page} maxPage={Math.max(Math.ceil(total / PAGE_SIZE) - 1, 0)} onSet={handlePageSet}/>
      </div>
    );

  }
);


const PAGE_SIZE = 50;

function serializeQuery(query: WordQuery): Search {
  const search = new URLSearchParams();
  if (query.parameter.kind === "normal") {
    search.set("text", query.parameter.text);
    search.set("mode", query.parameter.mode);
    search.set("type", query.parameter.type);
    search.set("page", query.page.toString());
  } else {
    search.set("kind", query.parameter.kind);
    search.set("number", query.parameter.number.toString());
  }
  return search;
}

function deserializeQuery(search: Search): WordQuery {
  const number = castWordNumber(search.get("number"));
  if (search.get("kind") === "exact" && number !== null) {
    const parameter = new ExactWordParameter(number);
    return {parameter, page: 0};
  } else {
    const text = search.get("text") ?? "";
    const mode = castWordMode(search.get("mode")) ?? "both";
    const type = castWordType(search.get("type")) ?? "prefix";
    const parameter = new NormalWordParameter(text, mode, type, DEFAULT_WORD_IGNORE_OPTIONS);
    const page = castPage(search.get("page")) ?? 0;
    return {parameter, page};
  }
}

function castWordMode(value: string | null): WordMode | null {
  const mode = WORD_MODES.find((candidate) => candidate === value);
  return mode ?? null;
}

function castWordType(value: string | null): WordType | null {
  const type = WORD_TYPES.find((candidate) => candidate === value);
  return type ?? null;
}

function castWordNumber(value: string | null): number | null {
  const number = (value !== null) ? Number(value) : NaN;
  return (Number.isInteger(number) && number >= 0) ? number : null;
}

function castPage(value: string | null): number | null {
  const page = (value !== null) ? Number(value) : NaN;
  return (Number.isInteger(page) && page >= 0) ? page : null;
}

export type WordQuery = {parameter: WordParameter, page: number};
