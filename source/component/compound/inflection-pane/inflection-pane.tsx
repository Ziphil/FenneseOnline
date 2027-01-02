//

import {Word, getInflectionSort} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {InflectionPaneSubstantView} from "./inflection-pane-substant-view";
import {InflectionPaneVerbantView} from "./inflection-pane-verbant-view";


export const InflectionPane = create(
  require("./inflection-pane.scss"), "InflectionPane",
  function ({
    word,
    ...rest
  }: {
    word: Word,
    className?: string
  }): ReactElement {

    const anatomy = word.anatomy?.toPlain() ?? null;
    const inflectionSort = (anatomy !== null) ? getInflectionSort(anatomy) : null;

    return (
      <div styleName="root" {...rest}>
        {(anatomy !== null) && (
          (inflectionSort === "substant") ? (
            <InflectionPaneSubstantView word={word} anatomy={anatomy}/>
          ) : (inflectionSort === "verbant") ? (
            <InflectionPaneVerbantView word={word} anatomy={anatomy}/>
          ) : null
        )}
      </div>
    );

  }
);
