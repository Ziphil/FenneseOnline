//

import {Anatomy} from "ogorasso";
import {Fragment, ReactElement, useState} from "react";
import {Segment, SegmentGroup} from "/source/component/atom/segment-group";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {InflectionViewSubstantTable} from "./inflection-view-substant-table";
import {InflectionViewVerbantTable} from "./inflection-view-verbant-table";


export const InflectionViewVerbantView = create(
  require("./inflection-view-substant-view.scss"), "InflectionViewVerbantView",
  function ({
    anatomy
  }: {
    anatomy: Anatomy
  }): ReactElement {

    const {trans} = useTrans("inflectionView");

    const [shownCategory, setShownCategory] = useState<(typeof SELECT_CATEGORIES)[number]>("base");
    const [shownVoice, setShownVoice] = useState<(typeof SELECT_VOICES)[number]>("active");
    const [shownDefiniteness, setShowDefiniteness] = useState<(typeof SELECT_DEFINITENESS)[number]>("definite");

    return (
      <Fragment>
        <dl styleName="select-table">
          <dt styleName="select-label">{trans("varbantCategory.label")}</dt>
          <dd styleName="select-value">
            <SegmentGroup value={shownCategory} onSet={setShownCategory}>
              {SELECT_CATEGORIES.map((category) => (
                <Segment value={category} key={category}>{trans(`varbantCategory.${category}`)}</Segment>
              ))}
            </SegmentGroup>
          </dd>
          <dt styleName="select-label">{trans("voice.label")}</dt>
          <dd styleName="select-value">
            <SegmentGroup value={shownVoice} onSet={setShownVoice}>
              {SELECT_VOICES.map((voice) => (
                <Segment value={voice} key={voice}>{trans(`voice.${voice}`)}</Segment>
              ))}
            </SegmentGroup>
          </dd>
          {(shownCategory !== "base") && (
            <>
              <dt styleName="select-label">{trans("definiteness.label")}</dt>
              <dd styleName="select-value">
                <SegmentGroup value={shownDefiniteness} onSet={setShowDefiniteness}>
                  {SELECT_DEFINITENESS.map((definiteness) => (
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
                <InflectionViewVerbantTable anatomy={anatomy} baseInflection={{sort: "verbant", category: "base", voice}}/>
              </div>
            ) : SELECT_DEFINITENESS.map((definiteness) => (
              <div styleName="page" key={`${category}-${voice}-${definiteness}`} {...data({shown: category === shownCategory && voice === shownVoice && definiteness === shownDefiniteness})}>
                <InflectionViewSubstantTable anatomy={anatomy} baseInflection={{sort: "verbant", category, voice, definiteness}}/>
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
const SELECT_DEFINITENESS = ["definite", "indefinite"] as const;