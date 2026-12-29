//

import {WordType} from "ogorasso";
import {ChangeEvent, ReactElement, useCallback, useId} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const WordTypeSelect = create(
  null, "WordTypeSelect",
  function <T extends WordType>({
    type,
    optionTypes,
    kind,
    onSet,
    ...rest
  }: {
    type: T,
    optionTypes: ReadonlyArray<T>,
    kind: "radio" | "select",
    onSet: (type: T) => void,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordTypeSelect");

    const name = useId();

    const handleChange = useCallback(function (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void {
      onSet(event.target.value as T);
    }, [onSet]);

    return (kind === "radio") ? (
      <div role="radiogroup" {...rest}>
        {optionTypes.map((optionType) => (
          <label key={optionType}>
            <input type="radio" name={name} value={optionType} checked={optionType === type} onChange={handleChange}/>
            {trans(`label.${optionType}`)}
          </label>
        ))}
      </div>
    ) : (
      <select value={type} onChange={handleChange} {...rest}>
        {optionTypes.map((optionType) => (
          <option key={optionType} value={optionType}>{trans(`label.${optionType}`)}</option>
        ))}
      </select>
    );

  }
);
