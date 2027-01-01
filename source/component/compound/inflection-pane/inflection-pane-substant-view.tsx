//

import {Anatomy} from "ogorasso";
import {Fragment, ReactElement, useState} from "react";
import {Segment, SegmentGroup} from "/source/component/atom/segment-group";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {InflectionPaneSubstantTable} from "./inflection-pane-substant-table";


export const InflectionPaneSubstantView = create(
  require("./inflection-pane-substant-view.scss"), "InflectionPaneSubstantView",
  function ({
    anatomy
  }: {
    anatomy: Anatomy
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    const [shownCategory, setShownCategory] = useState<(typeof SELECT_CATEGORIES)[number]>("base");
    const [shownDefiniteness, setShowDefiniteness] = useState<(typeof SELECT_DEFINITENESSES)[number]>("indefinite");

    return (
      <Fragment>
        <dl styleName="select-table">
          <dt styleName="select-label">{trans("substantCategory.label")}</dt>
          <dd>
            <SegmentGroup value={shownCategory} onSet={setShownCategory}>
              {SELECT_CATEGORIES.map((category) => (
                <Segment value={category} key={category}>{trans(`substantCategory.${category}`)}</Segment>
              ))}
            </SegmentGroup>
          </dd>
          <dt styleName="select-label">{trans("definiteness.label")}</dt>
          <dd>
            <SegmentGroup value={shownDefiniteness} onSet={setShowDefiniteness}>
              {SELECT_DEFINITENESSES.map((definiteness) => (
                <Segment value={definiteness} key={definiteness}>{trans(`definiteness.${definiteness}`)}</Segment>
              ))}
            </SegmentGroup>
          </dd>
        </dl>
        <div styleName="page-list">
          {SELECT_CATEGORIES.map((category) => SELECT_DEFINITENESSES.map((definiteness) => (
            <div styleName="page" key={`${category}-${definiteness}`} {...data({shown: category === shownCategory && definiteness === shownDefiniteness})}>
              <InflectionPaneSubstantTable anatomy={anatomy} baseInflection={{sort: "substant", category, definiteness}}/>
            </div>
          )))}
        </div>
      </Fragment>
    );

  }
);


const SELECT_CATEGORIES = ["base", "adjective"] as const;
const SELECT_DEFINITENESSES = ["indefinite", "definite"] as const;
