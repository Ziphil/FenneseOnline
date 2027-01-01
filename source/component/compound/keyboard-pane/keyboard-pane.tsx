/* eslint-disable react/jsx-closing-bracket-location */

import {ReactElement, RefObject, useCallback} from "react";
import {create} from "/source/component/create";
import {AdditionalProps, data} from "/source/module/data";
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
        {ALPHABETS.map((alphabet) => (
          <KeyboardPaneButton key={alphabet} char={alphabet} onInsert={handleInsert} {...data({leftmost: LEFTMOST_ALPHABETS.includes(alphabet)})}/>
        ))}
        {DIACRITICS.map((diacritic) => (
          <KeyboardPaneButton key={diacritic} char={diacritic} diacritic={true} onInsert={handleInsert}/>
        ))}
      </div>
    );

  }
);


const ALPHABETS = ["к", "г", "х", "ҕ", "т", "д", "с", "з", "п", "б", "ф", "в", "ш", "ж", "ц", "ч", "ӈ", "н", "м", "л", "р", "е", "и", "о", "у", "а"] as const;
const LEFTMOST_ALPHABETS = ["к", "п", "ӈ", "е"];
const DIACRITICS = ["\u0302", "\u0300", "\u0301"];
