/* eslint-disable react/jsx-closing-bracket-location */

import {ReactElement} from "react";
import {create} from "/source/component/create";
import {AdditionalProps} from "/source/module/data";


export const KeyboardPaneButton = create(
  require("./keyboard-pane-button.scss"), "KeyboardPaneButton",
  function ({
    char,
    diacritic = false,
    ...rest
  }: {
    char: string,
    diacritic?: boolean,
    className?: string
  } & AdditionalProps): ReactElement {

    return (
      <button styleName="root" type="button" {...rest}>
        {(diacritic) ? (
          <span styleName="stack">
            <span styleName="base">{"\u25CC"}</span>
            <span styleName="diacritic">{SPACING_DIACRITICS.get(char) ?? char}</span>
          </span>
        ) : (
          <span styleName="alphabet">{char}</span>
        )}
      </button>
    );

  }
);


const SPACING_DIACRITICS = new Map([
  ["\u0302", "\u02C6"],
  ["\u0300", "\u02CB"],
  ["\u0301", "\u02CA"]
]);
