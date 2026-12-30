//

import {Information} from "ogorasso";
import {ReactElement} from "react";
import {Markdown} from "/source/component/atom/markdown";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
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
      <WordCardItem title={(information.title === "類義比較") ? trans("information.comparison") : information.title} {...rest}>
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