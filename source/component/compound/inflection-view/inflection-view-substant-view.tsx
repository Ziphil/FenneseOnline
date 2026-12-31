//

import {Anatomy} from "ogorasso";
import {Fragment, ReactElement, useState} from "react";
import {Segment, SegmentGroup} from "/source/component/atom/segment-group";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {aria, data} from "/source/module/data";
import {InflectionViewSubstantTable} from "./inflection-view-substant-table";


export const InflectionViewSubstantView = create(
  require("./inflection-view.scss"), "InflectionViewSubstantView",
  function ({
    anatomy,
    ...rest
  }: {
    anatomy: Anatomy,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("inflectionView");

    const [category, setCategory] = useState<"base" | "adjective">("base");

    return (
      <Fragment>
        <div styleName="select" {...aria({hidden: true})}>
          <SegmentGroup value={category} onSet={setCategory}>
            <Segment value="base">{trans("substantCategory.base")}</Segment>
            <Segment value="adjective">{trans("substantCategory.adjective")}</Segment>
          </SegmentGroup>
        </div>
        <div styleName="page-list">
          <div styleName="page" {...data({shown: category === "base"})}>
            <InflectionViewSubstantTable anatomy={anatomy} baseInflection={{sort: "substant", category: "base"}}/>
          </div>
          <div styleName="page" {...data({shown: category === "adjective"})}>
            <InflectionViewSubstantTable anatomy={anatomy} baseInflection={{sort: "substant", category: "adjective"}}/>
          </div>
        </div>
      </Fragment>
    );

  }
);
