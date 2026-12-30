//

import {ChangeEvent, FocusEvent, ReactElement, Ref} from "react";
import {create} from "/source/component/create";


export const Input = create(
  require("./input.scss"), "Input",
  function ({
    name,
    type,
    onChange,
    onBlur,
    ref,
    ...rest
  }: {
    name?: string,
    type?: string,
    onChange?: (event: ChangeEvent<HTMLInputElement>) => unknown,
    onBlur?: (event: FocusEvent<HTMLInputElement>) => unknown,
    ref?: Ref<HTMLInputElement>,
    className?: string
  }): ReactElement {

    return (
      <input
        ref={ref}
        name={name}
        type={type}
        onChange={onChange}
        onBlur={onBlur}
        styleName="root"
        {...rest}
      />
    );

  }
);
