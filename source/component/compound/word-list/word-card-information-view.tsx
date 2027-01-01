//

import {Information} from "ogorasso";
import {Fragment, ReactElement} from "react";
import {Markdown} from "/source/component/atom/markdown";
import {WordLink} from "/source/component/compound/word-link";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {WordCardAnchor} from "./word-card-anchor";
import {WordCardItem} from "./word-card-item";


export const WordCardInformationView = create(
  require("./word-card-information-view.scss"), "WordCardInformationView",
  function ({
    information,
    index,
    ...rest
  }: {
    information: Information,
    index: number,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordList");

    return (
      <WordCardItem title={(information.type !== "other") ? trans(`information.${information.type}`) : ""} {...rest}>
        {(information.type === "comparison") && (
          <div styleName="comparison">
            <span styleName="comparison-bracket" {...data({position: "left"})}>⟪</span>
            {information.comparedWords.map((word, index) => (
              <Fragment key={index}>
                {(index > 0) && <span styleName="comparison-separator">, </span>}
                <WordLink word={word}>
                  {word.spelling}
                </WordLink>
              </Fragment>
            ))}
            <span styleName="comparison-bracket" {...data({position: "right"})}>⟫</span>
          </div>
        )}
        <Markdown styleName="content" components={{a: WordCardAnchor}}>
          {convertText(information.text)}
        </Markdown>
      </WordCardItem>
    );

  }
);


function convertText(text: string): string {
  text = text.replace(/(、|。|」|』|〉)/g, (match) => match + " ");
  text = text.replace(/(「|『|〈)/g, (match) => " " + match);
  text = text.replace(/(、|。)\s+(」|』|〉)/g, (match, before, after) => before + after);
  text = text.replace(/(」|』|〉)\s+(、|。|,|\.)/g, (match, before, after) => before + after);
  text = text.replace(/(\(|「|『|〈)\s+(「|『|〈)/g, (match, before, after) => before + after);
  text = text.replace(/^\s+(「|『|〈)/g, (match, paren) => paren);
  text = text.replace(/(」|』|〉)\s+$/g, (match, paren) => paren);
  return text;
}