//

import {ChangeEvent, ReactElement, ReactNode, useCallback, useContext} from "react";
import {create} from "/source/component/create";
import {AdditionalProps, data} from "/source/module/data";
import {segmentGroupContext} from "./segment-group-context";


export const Segment = create(
  require("./segment.scss"), "Segment",
  function ({
    value,
    children,
    ...rest
  }: {
    value: string,
    children?: ReactNode,
    className?: string
  } & AdditionalProps): ReactElement {

    const {name, value: groupValue, onSet} = useContext(segmentGroupContext);
    const checked = value === groupValue;

    const handleChange = useCallback(function (event: ChangeEvent<HTMLInputElement>): void {
      onSet(event.target.value);
    }, [onSet]);

    return (
      <label styleName="root" {...data({checked})} {...rest}>
        <input styleName="input" type="radio" name={name} value={value} checked={checked} onChange={handleChange}/>
        {children}
      </label>
    );

  }
);
