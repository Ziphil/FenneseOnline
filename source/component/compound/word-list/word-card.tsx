//

import {Word, WordMatch} from "ogorasso";
import {Fragment, ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {aria} from "/source/module/data";
import {WordCardAnatomyView} from "./word-card-anatomy-view";
import {WordCardSectionView} from "./word-card-section-view";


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

    const {trans} = useTrans("wordList");

    return (
      <article styleName="root" {...rest}>
        <div styleName="spine" {...aria({hidden: true})}>
          <div styleName="kind">
            <span styleName="kind-text">{trans(`kind.${word.kind}`)}</span>
          </div>
          <div styleName="number">
            <span styleName="number-text">{word.number}</span>
          </div>
        </div>
        <div styleName="cover">
          <hgroup styleName="top">
            <h2 styleName="spelling">{word.spelling}</h2>
            {word.alternativeSpellings.length > 0 && (
              <div styleName="alternative">
                {word.alternativeSpellings.map((spelling, index) => (
                  <Fragment key={index}>
                    {(index > 0) && <span>,</span>}
                    <span styleName="alternative-spelling">{spelling}</span>
                  </Fragment>
                ))}
              </div>
            )}
          </hgroup>
          <div styleName="main">
            <div styleName="anatomy">
              <WordCardAnatomyView word={word}/>
            </div>
            <div styleName="content">
              {word.sections.map((section, index) => (
                <WordCardSectionView key={index} section={section} index={index}/>
              ))}
            </div>
          </div>
        </div>
      </article>
    );

  }
);
