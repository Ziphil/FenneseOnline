//

import {Anatomy, Definiteness, InflectionForActuality, Voice, Word, isInflectionActual} from "ogorasso";
import {ReactElement, useMemo} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {InflectionPaneFormView} from "./inflection-pane-form-view";


export const InflectionPaneSubstantTable = create(
  require("./inflection-pane-substant-table.scss"), "InflectionPaneSubstantTable",
  function ({
    word,
    anatomy,
    baseInflection,
    isWaterPossible = true
  }: {
    word: Word,
    anatomy: Anatomy,
    baseInflection: SubstantBaseInflection,
    isWaterPossible?: boolean
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    const {isWaterActual, isFireActual} = useMemo(() => {
      const equivalentTypes = word.sections.flatMap((section) => section.equivalents.map((equivalent) => equivalent.type));
      if (baseInflection.sort === "substant") {
        const isWaterActual = isInflectionActual(equivalentTypes, {...baseInflection, gender: "water"} as InflectionForActuality);
        const isFireActual = isInflectionActual(equivalentTypes, {...baseInflection, gender: "fire"} as InflectionForActuality);
        return {isWaterActual, isFireActual};
      } else {
        return {isWaterActual: true, isFireActual: true};
      }
    }, [word, baseInflection]);

    return (
      <table styleName="root" {...data({size: (isWaterPossible) ? 4 : 2})}>
        <thead>
          <tr>
            <td/>
            {TABLE_PHORICITIES.map((phoricity) => (
              <th styleName="label" colSpan={(isWaterPossible) ? 2 : 1} key={phoricity}>
                {trans(`phoricity.${phoricity}`)}
              </th>
            ))}
          </tr>
          {(isWaterPossible) && (
            <tr>
              <td/>
              {TABLE_PHORICITIES.map((phoricity) => TABLE_GENDERS.map((gender) => (
                <th styleName="label" key={gender}>
                  {trans(`gender.${gender}`)}
                </th>
              )))}
            </tr>
          )}
        </thead>
        <tbody>
          {TABLE_CASES.map((caze) => (
            <tr key={caze}>
              <th styleName="label">{trans(`case.${caze}`)}</th>
              {TABLE_PHORICITIES.map((phoricity) => (
                TABLE_GENDERS.map((gender) => (gender !== "water" || isWaterPossible) && (
                  <td styleName="form" key={`${phoricity}-${gender}`}>
                    <InflectionPaneFormView actual={(gender === "water") ? isWaterActual : isFireActual}>
                      {word.getForm({...baseInflection, phoricity, gender, case: caze})}
                    </InflectionPaneFormView>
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