/* eslint-disable react/jsx-closing-bracket-location */

import {ReactElement} from "react";
import {create} from "/source/component/create";
import {AdditionalProps, data} from "/source/module/data";
import {KeyboardPaneButton} from "./keyboard-pane-button";


export const KeyboardPane = create(
  require("./keyboard-pane.scss"), "KeyboardPane",
  function ({
    ...rest
  }: {
    className?: string
  } & AdditionalProps): ReactElement {

    return (
      <div styleName="root" {...rest}>
        {ALPHABETS.map((alphabet) => (
          <KeyboardPaneButton key={alphabet} char={alphabet} {...data({leftmost: LEFTMOST_ALPHABETS.includes(alphabet)})}/>
        ))}
        {DIACRITICS.map((diacritic) => (
          <KeyboardPaneButton key={diacritic} char={diacritic} diacritic={true}/>
        ))}
      </div>
    );

  }
);


const ALPHABETS = ["к", "г", "х", "ҕ", "т", "д", "с", "з", "п", "б", "ф", "в", "ш", "ж", "ц", "ч", "ӈ", "н", "м", "л", "р", "е", "и", "о", "у", "а"] as const;
const DIACRITICS = ["\u0302", "\u0300", "\u0301"];
const LEFTMOST_ALPHABETS = ["к", "п", "ӈ", "е"];