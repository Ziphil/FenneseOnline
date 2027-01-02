//

import {Anatomy, Word, isInflectionActual} from "ogorasso";
import {ReactElement, useMemo} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {InflectionPaneFormView} from "./inflection-pane-form-view";


export const InflectionPaneOtherTable = create(
  require("./inflection-pane-substant-table.scss"), "InflectionPaneOtherTable",
  function ({
    word,
    anatomy,
    isAdverbPossible = true,
    isPrepositionalPossible = true
  }: {
    word: Word,
    anatomy: Anatomy,
    isAdverbPossible?: boolean,
    isPrepositionalPossible?: boolean
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    const {isAdverbSimpleActual, isAdverbKActual, isPrepositionalActual} = useMemo(() => {
      const equivalentTypes = word.sections.flatMap((section) => section.equivalents.map((equivalent) => equivalent.type));
      const isAdverbSimpleActual = isInflectionActual(equivalentTypes, {sort: "substant", category: "adverb", type: "simple"});
      const isAdverbKActual = isInflectionActual(equivalentTypes, {sort: "substant", category: "adverb", type: "k"});
      const isPrepositionalActual = isInflectionActual(equivalentTypes, {sort: "substant", category: "prepositional"});
      return {isAdverbSimpleActual, isAdverbKActual, isPrepositionalActual};
    }, [word]);

    return (
      <table styleName="root" {...data({size: (isAdverbPossible && isPrepositionalPossible) ? 4 : 2})}>
        <thead>
          <tr>
            <td/>
            {(isAdverbPossible) && (
              <th styleName="label" colSpan={2}>
                {trans("substantCategory.adverb")}
              </th>
            )}
            {(isPrepositionalPossible) && (
              <th styleName="label" colSpan={2}>
                {trans("substantCategory.prepositional")}
              </th>
            )}
          </tr>
          <tr>
            <td/>
            {(isAdverbPossible) && TABLE_ADVERB_TYPES.map((type) => (
              <th styleName="label" key={type}>
                {trans(`adverbType.${type}`)}
              </th>
            ))}
            {(isPrepositionalPossible) && TABLE_GENDERS.map((gender) => (
              <th styleName="label" key={gender}>
                {trans(`gender.${gender}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th styleName="label">{trans("substantCategory.other")}</th>
            {(isAdverbPossible) && TABLE_ADVERB_TYPES.map((type) => (
              <td styleName="form" key={type}>
                <InflectionPaneFormView actual={(type === "simple") ? isAdverbSimpleActual : isAdverbKActual}>
                  {word.getForm({sort: "substant", category: "adverb", type})}
                </InflectionPaneFormView>
              </td>
            ))}
            {(isPrepositionalPossible) && TABLE_GENDERS.map((gender) => (
              <td styleName="form" key={gender}>
                <InflectionPaneFormView actual={isPrepositionalActual}>
                  {word.getForm({sort: "substant", category: "prepositional", gender})}
                </InflectionPaneFormView>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    );

  }
);


const TABLE_ADVERB_TYPES = ["simple", "k"] as const;
const TABLE_GENDERS = ["water", "fire"] as const;
