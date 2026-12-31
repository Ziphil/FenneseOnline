//

import {Anatomy, Voice, getForm} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const InflectionViewVerbantTable = create(
  require("./inflection-view-substant-table.scss"), "InflectionViewVerbantTable",
  function ({
    anatomy,
    baseInflection
  }: {
    anatomy: Anatomy,
    baseInflection: VerbantBaseInflection
  }): ReactElement {

    const {trans} = useTrans("inflectionView");

    return (
      <table styleName="root">
        <thead>
          <tr>
            <td/>
            {TABLE_TENSES.map((tense) => (
              <th styleName="label" colSpan={2} key={tense}>
                {trans(`tense.${tense}`)}
              </th>
            ))}
          </tr>
          <tr>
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
              <th styleName="label">{trans(`person.${person}`)}</th>
              {TABLE_TENSES.map((tense) => (
                TABLE_GENDERS.map((gender) => (
                  <td styleName="form" className="sans" key={`${tense}-${gender}`}>
                    {getForm(anatomy, {...baseInflection, tense, person, gender})}
                  </td>
                ))
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );

  }
);


type VerbantBaseInflection = {sort: "verbant", category: "base", voice: Voice};

const TABLE_VOICES = ["active", "passive"] as const;
const TABLE_TENSES = ["present", "past"] as const;
const TABLE_PERSONS = ["thirdDefinite", "thirdIndefinite", "second", "firstPlural", "firstSingular"] as const;
const TABLE_GENDERS = ["water", "fire"] as const;