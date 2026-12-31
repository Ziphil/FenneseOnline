//

import {ReactElement, ReactNode, useId, useMemo} from "react";
import {create} from "/source/component/create";
import {AdditionalProps} from "/source/module/data";
import {SegmentGroupContextProvider} from "./segment-group-context";


export const SegmentGroup = create(
  require("./segment-group.scss"), "SegmentGroup",
  function <V extends string>({
    value,
    onSet,
    children,
    ...rest
  }: {
    value: V,
    onSet: (value: V) => void,
    children?: ReactNode,
    className?: string
  } & AdditionalProps): ReactElement {

    const name = useId();
    const contextValue = useMemo(() => ({name, value, onSet: onSet as (value: string) => void}), [name, value, onSet]);

    return (
      <div styleName="root" role="radiogroup" {...rest}>
        <SegmentGroupContextProvider value={contextValue}>
          {children}
        </SegmentGroupContextProvider>
      </div>
    );

  }
);
