//

import {Anatomy} from "ogorasso";
import {Fragment, ReactElement, useState} from "react";
import {Segment, SegmentGroup} from "/source/component/atom/segment-group";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {InflectionViewSubstantTable} from "./inflection-view-substant-table";


export const InflectionViewSubstantView = create(
  require("./inflection-view-substant-view.scss"), "InflectionViewSubstantView",
  function ({
    anatomy
  }: {
    anatomy: Anatomy
  }): ReactElement {

    const {trans} = useTrans("inflectionView");

    const [shownCategory, setShownCategory] = useState<(typeof SELECT_CATEGORIES)[number]>("base");
    const [shownDefiniteness, setShowDefiniteness] = useState<(typeof SELECT_DEFINITENESS)[number]>("definite");

    return (
      <Fragment>
        <dl styleName="select-table">
          <dt styleName="select-label">{trans("substantCategory.label")}</dt>
          <dd styleName="select-value">
            <SegmentGroup value={shownCategory} onSet={setShownCategory}>
              {SELECT_CATEGORIES.map((category) => (
                <Segment value={category} key={category}>{trans(`substantCategory.${category}`)}</Segment>
              ))}
            </SegmentGroup>
          </dd>
          <dt styleName="select-label">{trans("definiteness.label")}</dt>
          <dd styleName="select-value">
            <SegmentGroup value={shownDefiniteness} onSet={setShowDefiniteness}>
              {SELECT_DEFINITENESS.map((definiteness) => (
                <Segment value={definiteness} key={definiteness}>{trans(`definiteness.${definiteness}`)}</Segment>
              ))}
            </SegmentGroup>
          </dd>
        </dl>
        <div styleName="page-list">
          {SELECT_CATEGORIES.map((category) => SELECT_DEFINITENESS.map((definiteness) => (
            <div styleName="page" key={`${category}-${definiteness}`} {...data({shown: category === shownCategory && definiteness === shownDefiniteness})}>
              <InflectionViewSubstantTable anatomy={anatomy} baseInflection={{sort: "substant", category, definiteness}}/>
            </div>
          )))}
        </div>
      </Fragment>
    );

  }
);


const SELECT_CATEGORIES = ["base", "adjective"] as const;
const SELECT_DEFINITENESS = ["definite", "indefinite"] as const;
