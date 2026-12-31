//

import {Anatomy, Voice, getForm} from "ogorasso";
import {Fragment, ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const InflectionViewSubstantTable = create(
  require("./inflection-view.scss"), "InflectionViewSubstantTable",
  function ({
    anatomy,
    baseInflection
  }: {
    anatomy: Anatomy,
    baseInflection: {sort: "substant", category: "base"} | {sort: "substant", category: "adjective"} | {sort: "verbant", category: "noun" | "adjective", voice: Voice}
  }): ReactElement {

    const {trans} = useTrans("inflectionView");

    return (
      <Fragment>
        {TABLE_DEFINITENESS.map((definiteness) => (
          <table styleName="table" key={definiteness}>
            <caption styleName="side-label">
              {("voice" in baseInflection) && <>{trans(`voice.${baseInflection.voice}`)}<br/></>}
              {trans(`definiteness.${definiteness}`)}
            </caption>
            <thead>
              <tr styleName="header">
                <td/>
                {TABLE_PHORICITIES.map((phoricity) => (
                  <th styleName="label" colSpan={2} key={phoricity}>
                    {trans(`phoricity.${phoricity}`)}
                  </th>
                ))}
              </tr>
              <tr styleName="header">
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
                  <th styleName="side-label">{trans(`case.${caze}`)}</th>
                  {TABLE_PHORICITIES.map((phoricity) => (
                    TABLE_GENDERS.map((gender) => (
                      <td styleName="form" key={`${phoricity}-${gender}`}>
                        {getForm(anatomy, {...baseInflection, phoricity, gender, case: caze, definiteness})}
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


const TABLE_DEFINITENESS = ["indefinite", "definite"] as const;
const TABLE_CASES = ["nominative", "accusative", "dative", "ablative", "instrumental", "locative"] as const;
const TABLE_PHORICITIES = ["verbophoric", "substophoric"] as const;
const TABLE_GENDERS = ["water", "fire"] as const;