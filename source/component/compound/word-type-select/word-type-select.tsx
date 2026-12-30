//

import {WordType} from "ogorasso";
import {ChangeEvent, ReactElement, useCallback, useId} from "react";
import {Radio} from "/source/component/atom/radio";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const WordTypeSelect = create(
  require("./word-type-select.scss"), "WordTypeSelect",
  function <T extends WordType>({
    type,
    optionTypes,
    onSet,
    kind,
    ...rest
  }: {
    type: T,
    optionTypes: ReadonlyArray<T>,
    onSet: (type: T) => void,
    kind: "radio" | "select",
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordTypeSelect");

    const name = useId();

    const handleChange = useCallback(function (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void {
      onSet(event.target.value as T);
    }, [onSet]);

    return (kind === "radio") ? (
      <div styleName="group" role="radiogroup" {...rest}>
        {optionTypes.map((optionType) => (
          <label styleName="item" key={optionType}>
            <Radio name={name} value={optionType} checked={optionType === type} onChange={handleChange}/>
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
