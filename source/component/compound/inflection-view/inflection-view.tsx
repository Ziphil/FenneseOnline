//

import {Anatomy, getInflectionSort} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {InflectionViewSubstantTable} from "./inflection-view-substant-table";


export const InflectionView = create(
  require("./inflection-view.scss"), "InflectionView",
  function ({
    anatomy,
    ...rest
  }: {
    anatomy: Anatomy,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("inflectionView");

    const inflectionSort = (anatomy !== null) ? getInflectionSort(anatomy) : null;

    return (
      <div styleName="root" {...rest}>
        {inflectionSort === "substant" ? (
          <div styleName="column">
            <InflectionViewSubstantTable anatomy={anatomy} baseInflection={{sort: "substant", category: "base"}}/>
          </div>
        ) : null}
      </div>
    );

  }
);
