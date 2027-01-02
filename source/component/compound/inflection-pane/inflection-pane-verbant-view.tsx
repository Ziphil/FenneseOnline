//

import {Anatomy, Definiteness, Voice, Word, isInflectionPossible} from "ogorasso";
import {Fragment, ReactElement, useMemo, useState} from "react";
import {Segment, SegmentGroup} from "/source/component/atom/segment-group";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {InflectionPaneSubstantTable} from "./inflection-pane-substant-table";
import {InflectionPaneVerbantTable} from "./inflection-pane-verbant-table";


export const InflectionPaneVerbantView = create(
  require("./inflection-pane-substant-view.scss"), "InflectionPaneVerbantView",
  function ({
    word,
    anatomy
  }: {
    word: Word,
    anatomy: Anatomy
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    const {possibleVoices} = useMemo(() => {
      const possibleVoices = [] as Array<Voice>;
      const isActivePossible = isInflectionPossible(anatomy, {sort: "verbant", category: "base", voice: "active"});
      const isPassivePossible = isInflectionPossible(anatomy, {sort: "verbant", category: "base", voice: "passive"});
      if (isActivePossible) {
        possibleVoices.push("active");
      }
      if (isPassivePossible) {
        possibleVoices.push("passive");
      }
      return {possibleVoices};
    }, [anatomy]);

    const [shownCategory, setShownCategory] = useState<VerbantInflectionCategory>(SELECT_CATEGORIES[0]);
    const [shownVoice, setShownVoice] = useState<Voice>(possibleVoices[0]);
    const [shownDefiniteness, setShowDefiniteness] = useState<Definiteness>(SELECT_DEFINITENESSES[0]);

    return (
      <Fragment>
        <dl styleName="select-table">
          {(true) && (
            <>
              <dt styleName="select-label">{trans("varbantCategory.label")}</dt>
              <dd>
                <SegmentGroup value={shownCategory} onSet={setShownCategory}>
                  {SELECT_CATEGORIES.map((category) => (
                    <Segment value={category} key={category}>{trans(`varbantCategory.${category}`)}</Segment>
                  ))}
                </SegmentGroup>
              </dd>
            </>
          )}
          {(possibleVoices.length > 1) && (
            <>
              <dt styleName="select-label">{trans("voice.label")}</dt>
              <dd>
                <SegmentGroup value={shownVoice} onSet={setShownVoice}>
                  {SELECT_VOICES.map((voice) => (possibleVoices.includes(voice)) && (
                    <Segment value={voice} key={voice}>{trans(`voice.${voice}`)}</Segment>
                  ))}
                </SegmentGroup>
              </dd>
            </>
          )}
          {(shownCategory === "adjective") && (
            <>
              <dt styleName="select-label">{trans("definiteness.label")}</dt>
              <dd>
                <SegmentGroup value={shownDefiniteness} onSet={setShowDefiniteness}>
                  {SELECT_DEFINITENESSES.map((definiteness) => (
                    <Segment value={definiteness} key={definiteness}>{trans(`definiteness.${definiteness}`)}</Segment>
                  ))}
                </SegmentGroup>
              </dd>
            </>
          )}
        </dl>
        <div styleName="page-list">
          {SELECT_CATEGORIES.map((category) => SELECT_VOICES.map((voice) => (
            (category === "base") ? (
              <div styleName="page" key={`${category}-${voice}`} {...data({shown: category === shownCategory && voice === shownVoice})}>
                <InflectionPaneVerbantTable word={word} anatomy={anatomy} baseInflection={{sort: "verbant", category: "base", voice}}/>
              </div>
            ) : (category === "noun") ? (
              <div styleName="page" key={`${category}-${voice}`} {...data({shown: category === shownCategory && voice === shownVoice})}>
                <InflectionPaneSubstantTable word={word} anatomy={anatomy} baseInflection={{sort: "verbant", category, voice, definiteness: "indefinite"}} isWaterPossible={false}/>
              </div>
            ) : SELECT_DEFINITENESSES.map((definiteness) => (
              <div styleName="page" key={`${category}-${voice}-${definiteness}`} {...data({shown: category === shownCategory && voice === shownVoice && definiteness === shownDefiniteness})}>
                <InflectionPaneSubstantTable word={word} anatomy={anatomy} baseInflection={{sort: "verbant", category, voice, definiteness}}/>
              </div>
            ))
          )))}
        </div>
      </Fragment>
    );

  }
);


const SELECT_CATEGORIES = ["base", "noun", "adjective"] as const;
const SELECT_VOICES = ["active", "passive"] as const;
const SELECT_DEFINITENESSES = ["indefinite", "definite"] as const;

type VerbantInflectionCategory = (typeof SELECT_CATEGORIES)[number];