//

import {Anatomy, getInflectionSort} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {InflectionPaneSubstantView} from "./inflection-pane-substant-view";
import {InflectionPaneVerbantView} from "./inflection-pane-verbant-view";


export const InflectionPane = create(
  require("./inflection-pane.scss"), "InflectionPane",
  function ({
    anatomy,
    ...rest
  }: {
    anatomy: Anatomy,
    className?: string
  }): ReactElement {

    const inflectionSort = (anatomy !== null) ? getInflectionSort(anatomy) : null;

    return (
      <div styleName="root" {...rest}>
        {(inflectionSort === "substant") ? (
          <InflectionPaneSubstantView anatomy={anatomy}/>
        ) : (inflectionSort === "verbant") ? (
          <InflectionPaneVerbantView anatomy={anatomy}/>
        ) : null}
      </div>
    );

  }
);
