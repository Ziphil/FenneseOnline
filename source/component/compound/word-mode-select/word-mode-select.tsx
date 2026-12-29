//

import {WordMode} from "ogorasso";
import {ChangeEvent, ReactElement, useCallback, useId} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const WordModeSelect = create(
  null, "WordModeSelect",
  function <M extends WordMode>({
    mode,
    optionModes,
    kind,
    onSet,
    ...rest
  }: {
    mode: M,
    optionModes: ReadonlyArray<M>,
    kind: "radio" | "select",
    onSet: (mode: M) => void,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordModeSelect");

    const name = useId();

    const handleChange = useCallback(function (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void {
      onSet(event.target.value as M);
    }, [onSet]);

    return (kind === "radio") ? (
      <div role="radiogroup" {...rest}>
        {optionModes.map((optionMode) => (
          <label key={optionMode}>
            <input type="radio" name={name} value={optionMode} checked={optionMode === mode} onChange={handleChange}/>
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
