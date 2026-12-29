//

import {Section} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {aria} from "/source/module/data";
import {toLatinNumeral} from "/source/util/misc";
import {WordCardEquivalentView} from "./word-card-equivalent-view";
import {WordCardInformationView} from "./word-card-information-view";


export const WordCardSectionView = create(
  require("./word-card-section-view.scss"), "WordCardSectionView",
  function ({
    section,
    index,
    ...rest
  }: {
    section: Section,
    index: number,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordList");

    return (
      <article styleName="root" {...rest}>
        <h3 styleName="label">{toLatinNumeral(index + 1)}</h3>
        <section styleName="equivalent">
          {section.equivalents.map((equivalent, index) => !equivalent.hidden && (
            <WordCardEquivalentView key={index} equivalent={equivalent} index={index}/>
          ))}
        </section>
        {section.informations.map((information, index) => !information.hidden && (
          <WordCardInformationView key={index} information={information} index={index}/>
        ))}
        <div styleName="separator" {...aria({hidden: true})}/>
      </article>
    );

  }
);
