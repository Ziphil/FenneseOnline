//

import {ChangeEvent, FocusEvent, ReactElement, Ref} from "react";
import {create} from "/source/component/create";


export const Radio = create(
  require("./radio.scss"), "Radio",
  function ({
    name,
    value,
    checked,
    defaultChecked,
    disabled,
    onChange,
    onBlur,
    ref,
    ...rest
  }: {
    name?: string,
    value?: string,
    checked?: boolean,
    defaultChecked?: boolean,
    disabled?: boolean,
    onChange?: (event: ChangeEvent<HTMLInputElement>) => unknown,
    onBlur?: (event: FocusEvent<HTMLInputElement>) => unknown,
    ref?: Ref<HTMLInputElement>,
    className?: string
  }): ReactElement {

    return (
      <input
        ref={ref}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onChange={onChange}
        onBlur={onBlur}
        styleName="root"
        {...rest}
      />
    );

  }
);
