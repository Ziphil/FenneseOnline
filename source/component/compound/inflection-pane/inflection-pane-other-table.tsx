//

import {Anatomy, getForm} from "ogorasso";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {InflectionPaneFormView} from "./inflection-pane-form-view";


export const InflectionPaneOtherTable = create(
  require("./inflection-pane-substant-table.scss"), "InflectionPaneOtherTable",
  function ({
    anatomy,
    showAdverb = true,
    showPrepositional = true
  }: {
    anatomy: Anatomy,
    showAdverb?: boolean,
    showPrepositional?: boolean
  }): ReactElement {

    const {trans} = useTrans("inflectionPane");

    return (
      <table styleName="root">
        <thead>
          <tr>
            <td/>
            {showAdverb && (
              <th styleName="label" colSpan={2}>
                {trans("substantCategory.adverb")}
              </th>
            )}
            {showPrepositional && (
              <th styleName="label" colSpan={2}>
                {trans("substantCategory.prepositional")}
              </th>
            )}
          </tr>
          <tr>
            <td/>
            {(showAdverb) && TABLE_ADVERB_TYPES.map((type) => (
              <th styleName="label" key={type}>
                {trans(`adverbType.${type}`)}
              </th>
            ))}
            {(showPrepositional) && TABLE_GENDERS.map((gender) => (
              <th styleName="label" key={gender}>
                {trans(`gender.${gender}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th styleName="label">{trans("substantCategory.other")}</th>
            {(showAdverb) && TABLE_ADVERB_TYPES.map((type) => (
              <td styleName="form" key={type}>
                <InflectionPaneFormView>{getForm(anatomy, {sort: "substant", category: "adverb", type})}</InflectionPaneFormView>
              </td>
            ))}
            {(showPrepositional) && TABLE_GENDERS.map((gender) => (
              <td styleName="form" key={gender}>
                <InflectionPaneFormView>{getForm(anatomy, {sort: "substant", category: "prepositional", gender})}</InflectionPaneFormView>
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
