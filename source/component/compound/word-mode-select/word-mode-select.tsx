//

import {WordMode} from "ogorasso";
import {ChangeEvent, ReactElement, useCallback, useId} from "react";
import {Radio} from "/source/component/atom/radio";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const WordModeSelect = create(
  require("./word-mode-select.scss"), "WordModeSelect",
  function <M extends WordMode>({
    mode,
    optionModes,
    onSet,
    kind,
    ...rest
  }: {
    mode: M,
    optionModes: ReadonlyArray<M>,
    onSet: (mode: M) => void,
    kind: "radio" | "select",
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordModeSelect");

    const name = useId();

    const handleChange = useCallback(function (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void {
      onSet(event.target.value as M);
    }, [onSet]);

    return (kind === "radio") ? (
      <div styleName="group" role="radiogroup" {...rest}>
        {optionModes.map((optionMode) => (
          <label styleName="item" key={optionMode}>
            <Radio name={name} value={optionMode} checked={optionMode === mode} onChange={handleChange}/>
            {trans(`label.${optionMode}`)}
          </label>
        ))}
      </div>
    ) : (
      <select value={mode} onChange={handleChange} {...rest}>
        {optionModes.map((optionMode) => (
          <option key={optionMode} value={optionMode}>{trans(`label.${optionMode}`)}</option>
        ))}
      </select>
    );

  }
);
