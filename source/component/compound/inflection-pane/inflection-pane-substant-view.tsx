//

import {Anatomy, Definiteness, isInflectionPossible, isSubstantBaseFormShort} from "ogorasso";
import {Fragment, ReactElement, useMemo, useState} from "react";
import {Segment, SegmentGroup} from "/source/component/atom/segment-group";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {InflectionPaneOtherTable} from "./inflection-pane-other-table";
import {InflectionPaneSubstantTable} from "./inflection-pane-substant-table";


export const InflectionPaneSubstantView = create(
  require("./inflection-pane-substant-view.scss"), "InflectionPaneSubstantView",
  function ({
    anatomy
  }: {
    anatomy: Anatomy
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    const possibleCategories = useMemo(() => {
      const categories = [] as Array<SubstantInflectionCategory>;
      if (isInflectionPossible(anatomy, {sort: "substant", category: "base", definiteness: "indefinite"}) || isInflectionPossible(anatomy, {sort: "substant", category: "base", definiteness: "definite"})) {
        categories.push("base");
      }
      if (isInflectionPossible(anatomy, {sort: "substant", category: "adjective"})) {
        categories.push("adjective");
      }
      if (isInflectionPossible(anatomy, {sort: "substant", category: "adverb"})) {
        categories.push("other");
      }
      if (isInflectionPossible(anatomy, {sort: "substant", category: "prepositional"})) {
        categories.push("other");
      }
      return categories;
    }, [anatomy]);
    const possibleDefinitenesses = useMemo(() => {
      const definitenesses = [] as Array<Definiteness>;
      if (isInflectionPossible(anatomy, {sort: "substant", category: "base", definiteness: "indefinite"})) {
        definitenesses.push("indefinite");
      }
      if (isInflectionPossible(anatomy, {sort: "substant", category: "base", definiteness: "definite"})) {
        definitenesses.push("definite");
      }
      return definitenesses;
    }, [anatomy]);

    const [shownCategory, setShownCategory] = useState<SubstantInflectionCategory>(possibleCategories[0]);
    const [shownDefiniteness, setShowDefiniteness] = useState<Definiteness>(possibleDefinitenesses[0]);

    const short = isSubstantBaseFormShort(anatomy);

    return (
      <Fragment>
        {(possibleCategories.length > 1 || possibleDefinitenesses.length > 1) && (
          <dl styleName="select-table">
            {(possibleCategories.length > 1) && (
              <>
                <dt styleName="select-label">{trans("substantCategory.label")}</dt>
                <dd>
                  <SegmentGroup value={shownCategory} onSet={setShownCategory}>
                    {SELECT_CATEGORIES.map((category) => (possibleCategories.includes(category)) && (
                      <Segment value={category} key={category}>{trans(`substantCategory.${category}`)}</Segment>
                    ))}
                  </SegmentGroup>
                </dd>
              </>
            )}
            {((shownCategory === "base" || shownCategory === "adjective") && possibleDefinitenesses.length > 1) && (
              <>
                <dt styleName="select-label">{trans("definiteness.label")}</dt>
                <dd>
                  <SegmentGroup value={shownDefiniteness} onSet={setShowDefiniteness}>
                    {SELECT_DEFINITENESSES.map((definiteness) => (possibleDefinitenesses.includes(definiteness)) && (
                      <Segment value={definiteness} key={definiteness}>{trans(`definiteness.${definiteness}`)}</Segment>
                    ))}
                  </SegmentGroup>
                </dd>
              </>
            )}
          </dl>
        )}
        <div styleName="page-list">
          {SELECT_CATEGORIES.map((category) => (
            (category === "other") ? (
              <div styleName="page" key={category} {...data({shown: category === shownCategory})}>
                <InflectionPaneOtherTable anatomy={anatomy}/>
              </div>
            ) : SELECT_DEFINITENESSES.map((definiteness) => (
              <div styleName="page" key={`${category}-${definiteness}`} {...data({shown: category === shownCategory && definiteness === shownDefiniteness})}>
                <InflectionPaneSubstantTable anatomy={anatomy} baseInflection={{sort: "substant", category, definiteness, short}}/>
              </div>
            ))))}
        </div>
      </Fragment>
    );

  }
);


const SELECT_CATEGORIES = ["base", "adjective", "other"] as const;
const SELECT_DEFINITENESSES = ["indefinite", "definite"] as const;

type SubstantInflectionCategory = (typeof SELECT_CATEGORIES)[number];