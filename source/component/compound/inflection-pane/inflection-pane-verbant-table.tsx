//

import {Anatomy, Voice, Word} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {InflectionPaneFormView} from "./inflection-pane-form-view";


export const InflectionPaneVerbantTable = create(
  require("./inflection-pane-substant-table.scss"), "InflectionPaneVerbantTable",
  function ({
    word,
    anatomy,
    baseInflection
  }: {
    word: Word,
    anatomy: Anatomy,
    baseInflection: VerbantBaseInflection
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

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
                  <td styleName="form" key={`${tense}-${gender}`}>
                    <InflectionPaneFormView>{word.getForm({...baseInflection, tense, person, gender})}</InflectionPaneFormView>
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

const TABLE_TENSES = ["present", "past"] as const;
const TABLE_PERSONS = ["thirdDefinite", "thirdIndefinite", "second", "firstPlural", "firstSingular"] as const;
const TABLE_GENDERS = ["water", "fire"] as const;