//

import {Information} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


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
        <h4 styleName="title">{information.title}</h4>
        <p styleName="content">
          {information.text}
        </p>
      </section>
    );

  }
);
