//

import {Anatomy, Word} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {data} from "/source/module/data";
import {InflectionPaneFormView} from "./inflection-pane-form-view";


export const InflectionPaneOtherTable = create(
  require("./inflection-pane-substant-table.scss"), "InflectionPaneOtherTable",
  function ({
    word,
    anatomy,
    hasAdverb = true,
    hasPrepositional = true
  }: {
    word: Word,
    anatomy: Anatomy,
    hasAdverb?: boolean,
    hasPrepositional?: boolean
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    return (
      <table styleName="root" {...data({size: (hasAdverb && hasPrepositional) ? 4 : 2})}>
        <thead>
          <tr>
            <td/>
            {(hasAdverb) && (
              <th styleName="label" colSpan={2}>
                {trans("substantCategory.adverb")}
              </th>
            )}
            {(hasPrepositional) && (
              <th styleName="label" colSpan={2}>
                {trans("substantCategory.prepositional")}
              </th>
            )}
          </tr>
          <tr>
            <td/>
            {(hasAdverb) && TABLE_ADVERB_TYPES.map((type) => (
              <th styleName="label" key={type}>
                {trans(`adverbType.${type}`)}
              </th>
            ))}
            {(hasPrepositional) && TABLE_GENDERS.map((gender) => (
              <th styleName="label" key={gender}>
                {trans(`gender.${gender}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th styleName="label">{trans("substantCategory.other")}</th>
            {(hasAdverb) && TABLE_ADVERB_TYPES.map((type) => (
              <td styleName="form" key={type}>
                <InflectionPaneFormView>{word.getForm({sort: "substant", category: "adverb", type})}</InflectionPaneFormView>
              </td>
            ))}
            {(hasPrepositional) && TABLE_GENDERS.map((gender) => (
              <td styleName="form" key={gender}>
                <InflectionPaneFormView>{word.getForm({sort: "substant", category: "prepositional", gender})}</InflectionPaneFormView>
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
