//

import {Anatomy, Definiteness, Word, isInflectionPossible, isSubstantBaseFormShort} from "ogorasso";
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
    word,
    anatomy
  }: {
    word: Word,
    anatomy: Anatomy
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    const short = isSubstantBaseFormShort(anatomy);

    const {possibleCategories, possibleDefinitenesses, isAdverbPossible, isPrepositionalPossible} = useMemo(() => {
      const possibleCategories = [] as Array<SubstantInflectionCategory>;
      const possibleDefinitenesses = [] as Array<Definiteness>;
      const isBaseIndefinitePossible = isInflectionPossible(anatomy, {sort: "substant", category: "base", definiteness: "indefinite", short});
      const isBaseDefinitePossible = isInflectionPossible(anatomy, {sort: "substant", category: "base", definiteness: "definite", short});
      const isAdjectivePossible = isInflectionPossible(anatomy, {sort: "substant", category: "adjective"});
      const isAdverbPossible = isInflectionPossible(anatomy, {sort: "substant", category: "adverb"});
      const isPrepositionalPossible = isInflectionPossible(anatomy, {sort: "substant", category: "prepositional"});
      if (isBaseIndefinitePossible || isBaseDefinitePossible) {
        possibleCategories.push("base");
      }
      if (isAdjectivePossible) {
        possibleCategories.push("adjective");
      }
      if (isAdverbPossible) {
        possibleCategories.push("other");
      }
      if (isPrepositionalPossible) {
        possibleCategories.push("other");
      }
      if (isBaseIndefinitePossible) {
        possibleDefinitenesses.push("indefinite");
      }
      if (isBaseDefinitePossible) {
        possibleDefinitenesses.push("definite");
      }
      return {possibleCategories, possibleDefinitenesses, isAdverbPossible, isPrepositionalPossible};
    }, [anatomy, short]);

    const [shownCategory, setShownCategory] = useState<SubstantInflectionCategory>(possibleCategories[0]);
    const [shownDefiniteness, setShowDefiniteness] = useState<Definiteness>(possibleDefinitenesses[0]);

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
                <InflectionPaneOtherTable word={word} anatomy={anatomy} isAdverbPossible={isAdverbPossible} isPrepositionalPossible={isPrepositionalPossible}/>
              </div>
            ) : SELECT_DEFINITENESSES.map((definiteness) => (
              <div styleName="page" key={`${category}-${definiteness}`} {...data({shown: category === shownCategory && definiteness === shownDefiniteness})}>
                <InflectionPaneSubstantTable word={word} anatomy={anatomy} baseInflection={{sort: "substant", category, definiteness, short}}/>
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