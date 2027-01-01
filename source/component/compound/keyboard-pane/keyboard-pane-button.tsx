/* eslint-disable react/jsx-closing-bracket-location */

import {ReactElement, useCallback} from "react";
import {create} from "/source/component/create";
import {AdditionalProps} from "/source/module/data";
import {preventDefault} from "/source/util/form";


export const KeyboardPaneButton = create(
  require("./keyboard-pane-button.scss"), "KeyboardPaneButton",
  function ({
    char,
    diacritic = false,
    onInsert,
    ...rest
  }: {
    char: string,
    diacritic?: boolean,
    onInsert?: (char: string) => unknown,
    className?: string
  } & AdditionalProps): ReactElement {

    const handleClick = useCallback(function (): void {
      onInsert?.(char);
    }, [char, onInsert]);

    return (
      <button styleName="root" type="button" onMouseDown={preventDefault} onClick={handleClick} {...rest}>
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
