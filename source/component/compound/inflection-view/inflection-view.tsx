//

import {Anatomy, getInflectionSort} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {InflectionViewSubstantView} from "./inflection-view-substant-view";
import {InflectionViewVerbantView} from "./inflection-view-verbant-view";


export const InflectionView = create(
  require("./inflection-view.scss"), "InflectionView",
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
          <InflectionViewSubstantView anatomy={anatomy}/>
        ) : (inflectionSort === "verbant") ? (
          <InflectionViewVerbantView anatomy={anatomy}/>
        ) : null}
      </div>
    );

  }
);
