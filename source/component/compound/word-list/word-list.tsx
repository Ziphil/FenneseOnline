//

import {SearchResult, Word, WordMatch} from "ogorasso";
import {ReactElement} from "react";
import {SingleLineText} from "/source/component/atom/single-line-text";
import {create} from "/source/component/create";


export const WordList = create(
  null, "WordList",
  function ({
    results,
    ...rest
  }: {
    results: ReadonlyArray<SearchResult<Word, WordMatch>>,
    className?: string
  }): ReactElement {

    return (
      <ul {...rest}>
        {results.map(([word]) => (
          <li key={word.number}>
            <SingleLineText>{word.spelling}</SingleLineText>
          </li>
        ))}
      </ul>
    );

  }
);
