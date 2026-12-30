//

import {Information} from "ogorasso";
import {ReactElement} from "react";
import {Markdown} from "/source/component/atom/markdown";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {WordCardAnchor} from "./word-card-anchor";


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
      <section styleName="root" {...rest}>
        <h4 styleName="title">
          {(information.title === "類義比較") ? trans("information.comparison") : information.title}
        </h4>
        <Markdown styleName="content" components={{a: WordCardAnchor}}>
          {convertText(information.text)}
        </Markdown>
      </section>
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