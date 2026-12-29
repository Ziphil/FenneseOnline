//

import {SearchResult, Word, WordMatch} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {WordCard} from "./word-card";


export const WordList = create(
  require("./word-list.scss"), "WordList",
  function ({
    results,
    ...rest
  }: {
    results: ReadonlyArray<SearchResult<Word, WordMatch>>,
    className?: string
  }): ReactElement {

    return (
      <ul styleName="root" {...rest}>
        {results.map(([word, matches]) => (
          <li styleName="item" key={word.number}>
            <WordCard word={word} matches={matches}/>
          </li>
        ))}
      </ul>
    );

  }
);
