//

import {Word, WordMatch} from "ogorasso";
import {ReactElement} from "react";
import {SingleLineText} from "/source/component/atom/single-line-text";
import {create} from "/source/component/create";


export const WordCard = create(
  require("./word-card.scss"), "WordCard",
  function ({
    word,
    matches,
    ...rest
  }: {
    word: Word,
    matches: ReadonlyArray<WordMatch>,
    className?: string
  }): ReactElement {

    return (
      <article styleName="root" {...rest}>
        <SingleLineText>{word.spelling}</SingleLineText>
      </article>
    );

  }
);
