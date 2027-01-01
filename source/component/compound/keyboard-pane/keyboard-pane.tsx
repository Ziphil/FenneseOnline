/* eslint-disable react/jsx-closing-bracket-location */

import {ReactElement, RefObject, useCallback} from "react";
import {create} from "/source/component/create";
import {AdditionalProps} from "/source/module/data";
import {insertTextAtCaret} from "/source/util/form";
import {KeyboardPaneButton} from "./keyboard-pane-button";


export const KeyboardPane = create(
  require("./keyboard-pane.scss"), "KeyboardPane",
  function ({
    targetRef,
    ...rest
  }: {
    targetRef: RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
    className?: string
  } & AdditionalProps): ReactElement {

    const handleInsert = useCallback(function (char: string): void {
      if (targetRef.current !== null) {
        insertTextAtCaret(targetRef.current, char);
      }
    }, [targetRef]);

    return (
      <div styleName="root" {...rest}>
        {ALPHABET_SPECS.map((spec) => (
          <KeyboardPaneButton key={spec.char} char={spec.char} onInsert={handleInsert} style={{gridRow: spec.row, gridColumn: spec.column}}/>
        ))}
        {DIACRITIC_SPECS.map((spec) => (
          <KeyboardPaneButton key={spec.char} char={spec.char} diacritic={true} onInsert={handleInsert} style={{gridRow: spec.row, gridColumn: spec.column}}/>
        ))}
      </div>
    );

  }
);


const ALPHABET_SPECS = [
  {char: "к", row: 1, column: 1}, {char: "г", row: 1, column: 2}, {char: "х", row: 1, column: 3}, {char: "ҕ", row: 1, column: 4}, {char: "т", row: 1, column: 5}, {char: "д", row: 1, column: 6}, {char: "с", row: 1, column: 7}, {char: "з", row: 1, column: 8},
  {char: "п", row: 2, column: 1}, {char: "б", row: 2, column: 2}, {char: "ф", row: 2, column: 3}, {char: "в", row: 2, column: 4}, {char: "ш", row: 2, column: 5}, {char: "ж", row: 2, column: 6}, {char: "ц", row: 2, column: 7}, {char: "ч", row: 2, column: 8},
  {char: "ӈ", row: 3, column: 1}, {char: "н", row: 3, column: 2}, {char: "м", row: 3, column: 3}, {char: "л", row: 3, column: 4}, {char: "р", row: 3, column: 5},
  {char: "е", row: 4, column: 1}, {char: "и", row: 4, column: 2}, {char: "о", row: 4, column: 3}, {char: "у", row: 4, column: 4}, {char: "а", row: 4, column: 5}
] as const;
const DIACRITIC_SPECS = [
  {char: "\u0302", row: 3, column: 8}, {char: "\u0300", row: 4, column: 7}, {char: "\u0301", row: 4, column: 8}
] as const;
