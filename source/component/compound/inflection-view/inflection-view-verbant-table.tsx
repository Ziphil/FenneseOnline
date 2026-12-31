//

import {Anatomy, getForm} from "ogorasso";
import {Fragment, ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const InflectionViewVerbantTable = create(
  require("./inflection-view.scss"), "InflectionViewVerbantTable",
  function ({
    anatomy,
    baseInflection
  }: {
    anatomy: Anatomy,
    baseInflection: {sort: "verbant", category: "base"}
  }): ReactElement {

    const {trans} = useTrans("inflectionView");

    return (
      <Fragment>
        {TABLE_VOICES.map((voice) => (
          <table styleName="table" key={voice}>
            <caption styleName="side-label">
              {trans(`voice.${voice}`)}
            </caption>
            <thead>
              <tr styleName="header">
                <td/>
                {TABLE_TENSES.map((tense) => (
                  <th styleName="label" colSpan={2} key={tense}>
                    {trans(`tense.${tense}`)}
                  </th>
                ))}
              </tr>
              <tr styleName="header">
                <td/>
                {TABLE_TENSES.map((tense) => TABLE_GENDERS.map((gender) => (
                  <th styleName="label" key={gender}>
                    {trans(`gender.${gender}`)}
                  </th>
                )))}
              </tr>
            </thead>
            <tbody>
              {TABLE_PERSONS.map((person) => (
                <tr key={person}>
                  <th styleName="side-label">{trans(`person.${person}`)}</th>
                  {TABLE_TENSES.map((tense) => (
                    TABLE_GENDERS.map((gender) => (
                      <td styleName="form" key={`${tense}-${gender}`}>
                        {getForm(anatomy, {...baseInflection, voice, tense, person, gender})}
                      </td>
                    ))
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </Fragment>
    );

  }
);


const TABLE_VOICES = ["active", "passive"] as const;
const TABLE_TENSES = ["present", "past"] as const;
const TABLE_PERSONS = ["thirdDefinite", "thirdIndefinite", "second", "firstPlural", "firstSingular"] as const;
const TABLE_GENDERS = ["water", "fire"] as const;