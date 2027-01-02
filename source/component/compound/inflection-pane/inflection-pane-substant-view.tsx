//

import {Anatomy, Definiteness, isInflectionPossible, isSubstantBaseFormShort} from "ogorasso";
import {Fragment, ReactElement, useMemo, useState} from "react";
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

    const [shownCategory, setShownCategory] = useState<SubstantInflectionCategory>(SELECT_CATEGORIES[0]);
    const [shownDefiniteness, setShowDefiniteness] = useState<Definiteness>(SELECT_DEFINITENESSES[0]);

    const possibleCategories = useMemo(() => new Set<SubstantInflectionCategory>([
      "base",
      ...((isInflectionPossible(anatomy, {sort: "substant", category: "adjective"})) ? ["adjective"] as const : [])
    ]), [anatomy]);
    const possibleDefinitenesses = useMemo(() => new Set<Definiteness>([
      "indefinite",
      ...((isInflectionPossible(anatomy, {sort: "substant", category: "base", definiteness: "definite"})) ? ["definite"] as const : [])
    ]), [anatomy]);

    const short = isSubstantBaseFormShort(anatomy);

    return (
      <Fragment>
        {(possibleCategories.size > 1 || possibleDefinitenesses.size > 1) && (
          <dl styleName="select-table">
            {(possibleCategories.size > 1) && (
              <>
                <dt styleName="select-label">{trans("substantCategory.label")}</dt>
                <dd>
                  <SegmentGroup value={shownCategory} onSet={setShownCategory}>
                    {SELECT_CATEGORIES.map((category) => (possibleCategories.has(category)) && (
                      <Segment value={category} key={category}>{trans(`substantCategory.${category}`)}</Segment>
                    ))}
                  </SegmentGroup>
                </dd>
              </>
            )}
            {(possibleDefinitenesses.size > 1) && (
              <>
                <dt styleName="select-label">{trans("definiteness.label")}</dt>
                <dd>
                  <SegmentGroup value={shownDefiniteness} onSet={setShowDefiniteness}>
                    {SELECT_DEFINITENESSES.map((definiteness) => (possibleDefinitenesses.has(definiteness)) && (
                      <Segment value={definiteness} key={definiteness}>{trans(`definiteness.${definiteness}`)}</Segment>
                    ))}
                  </SegmentGroup>
                </dd>
              </>
            )}
          </dl>
        )}
        <div styleName="page-list">
          {SELECT_CATEGORIES.map((category) => SELECT_DEFINITENESSES.map((definiteness) => (
            <div styleName="page" key={`${category}-${definiteness}`} {...data({shown: category === shownCategory && definiteness === shownDefiniteness})}>
              <InflectionPaneSubstantTable anatomy={anatomy} baseInflection={{sort: "substant", category, definiteness, short}}/>
            </div>
          )))}
        </div>
      </Fragment>
    );

  }
);


const SELECT_CATEGORIES = ["base", "adjective"] as const;
const SELECT_DEFINITENESSES = ["indefinite", "definite"] as const;

type SubstantInflectionCategory = (typeof SELECT_CATEGORIES)[number];