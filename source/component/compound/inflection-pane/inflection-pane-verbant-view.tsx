//

import {Anatomy} from "ogorasso";
import {Fragment, ReactElement, useState} from "react";
import {Segment, SegmentGroup} from "/source/component/atom/segment-group";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {InflectionPaneSubstantTable} from "./inflection-pane-substant-table";
import {InflectionPaneVerbantTable} from "./inflection-pane-verbant-table";


export const InflectionPaneVerbantView = create(
  require("./inflection-pane-substant-view.scss"), "InflectionPaneVerbantView",
  function ({
    anatomy
  }: {
    anatomy: Anatomy
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    const [shownCategory, setShownCategory] = useState<(typeof SELECT_CATEGORIES)[number]>("base");
    const [shownVoice, setShownVoice] = useState<(typeof SELECT_VOICES)[number]>("active");
    const [shownDefiniteness, setShowDefiniteness] = useState<(typeof SELECT_DEFINITENESSES)[number]>("indefinite");

    return (
      <Fragment>
        <dl styleName="select-table">
          <dt styleName="select-label">{trans("varbantCategory.label")}</dt>
          <dd>
            <SegmentGroup value={shownCategory} onSet={setShownCategory}>
              {SELECT_CATEGORIES.map((category) => (
                <Segment value={category} key={category}>{trans(`varbantCategory.${category}`)}</Segment>
              ))}
            </SegmentGroup>
          </dd>
          <dt styleName="select-label">{trans("voice.label")}</dt>
          <dd>
            <SegmentGroup value={shownVoice} onSet={setShownVoice}>
              {SELECT_VOICES.map((voice) => (
                <Segment value={voice} key={voice}>{trans(`voice.${voice}`)}</Segment>
              ))}
            </SegmentGroup>
          </dd>
          {(shownCategory !== "base") && (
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
                <InflectionPaneVerbantTable anatomy={anatomy} baseInflection={{sort: "verbant", category: "base", voice}}/>
              </div>
            ) : SELECT_DEFINITENESSES.map((definiteness) => (
              <div styleName="page" key={`${category}-${voice}-${definiteness}`} {...data({shown: category === shownCategory && voice === shownVoice && definiteness === shownDefiniteness})}>
                <InflectionPaneSubstantTable anatomy={anatomy} baseInflection={{sort: "verbant", category, voice, definiteness}}/>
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