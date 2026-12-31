//

import {Anatomy} from "ogorasso";
import {Fragment, ReactElement, useState} from "react";
import {Segment, SegmentGroup} from "/source/component/atom/segment-group";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {aria, data} from "/source/module/data";
import {InflectionViewSubstantTable} from "./inflection-view-substant-table";
import {InflectionViewVerbantTable} from "./inflection-view-verbant-table";


export const InflectionViewVerbantView = create(
  require("./inflection-view.scss"), "InflectionViewVerbantView",
  function ({
    anatomy,
    ...rest
  }: {
    anatomy: Anatomy,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("inflectionView");

    const [category, setCategory] = useState<"base" | "noun" | "adjective">("base");

    return (
      <Fragment>
        <div styleName="select" {...aria({hidden: true})}>
          <SegmentGroup value={category} onSet={setCategory}>
            <Segment value="base">{trans("varbantCategory.base")}</Segment>
            <Segment value="noun">{trans("varbantCategory.noun")}</Segment>
            <Segment value="adjective">{trans("varbantCategory.adjective")}</Segment>
          </SegmentGroup>
        </div>
        <div styleName="page-list">
          <div styleName="page" {...data({shown: category === "base"})}>
            <InflectionViewVerbantTable anatomy={anatomy} baseInflection={{sort: "verbant", category: "base"}}/>
          </div>
          <div styleName="page" {...data({shown: category === "noun"})}>
            <InflectionViewSubstantTable anatomy={anatomy} baseInflection={{sort: "verbant", category: "noun", voice: "active"}}/>
            <InflectionViewSubstantTable anatomy={anatomy} baseInflection={{sort: "verbant", category: "noun", voice: "passive"}}/>
          </div>
          <div styleName="page" {...data({shown: category === "adjective"})}>
            <InflectionViewSubstantTable anatomy={anatomy} baseInflection={{sort: "verbant", category: "adjective", voice: "active"}}/>
            <InflectionViewSubstantTable anatomy={anatomy} baseInflection={{sort: "verbant", category: "adjective", voice: "passive"}}/>
          </div>
        </div>
      </Fragment>
    );

  }
);
