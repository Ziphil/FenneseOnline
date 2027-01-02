//

import {Anatomy, Definiteness, Voice, getForm} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {InflectionPaneFormView} from "./inflection-pane-form-view";


export const InflectionPaneSubstantTable = create(
  require("./inflection-pane-substant-table.scss"), "InflectionPaneSubstantTable",
  function ({
    anatomy,
    baseInflection
  }: {
    anatomy: Anatomy,
    baseInflection: SubstantBaseInflection
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    return (
      <table styleName="root">
        <thead>
          <tr>
            <td/>
            {TABLE_PHORICITIES.map((phoricity) => (
              <th styleName="label" colSpan={2} key={phoricity}>
                {trans(`phoricity.${phoricity}`)}
              </th>
            ))}
          </tr>
          <tr>
            <td/>
            {TABLE_PHORICITIES.map((phoricity) => TABLE_GENDERS.map((gender) => (
              <th styleName="label" key={gender}>
                {trans(`gender.${gender}`)}
              </th>
            )))}
          </tr>
        </thead>
        <tbody>
          {TABLE_CASES.map((caze) => (
            <tr key={caze}>
              <th styleName="label">{trans(`case.${caze}`)}</th>
              {TABLE_PHORICITIES.map((phoricity) => (
                TABLE_GENDERS.map((gender) => (
                  <td styleName="form" key={`${phoricity}-${gender}`}>
                    <InflectionPaneFormView>{getForm(anatomy, {...baseInflection, phoricity, gender, case: caze})}</InflectionPaneFormView>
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


type SubstantBaseInflection =
  {sort: "substant", category: "base", definiteness: Definiteness, short?: boolean} |
  {sort: "substant", category: "adjective", definiteness: Definiteness} |
  {sort: "verbant", category: "noun" | "adjective", voice: Voice, definiteness: Definiteness};

const TABLE_CASES = ["nominative", "accusative", "dative", "ablative", "instrumental", "locative"] as const;
const TABLE_PHORICITIES = ["verbophoric", "substophoric"] as const;
const TABLE_GENDERS = ["water", "fire"] as const;