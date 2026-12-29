/* eslint-disable quote-props, @typescript-eslint/naming-convention */

import {ReactElement, ReactNode, Ref} from "react";
import {createWithRef} from "/source/component/create";
import {AdditionalProps, data} from "/source/module/data";


export const MultiLineText = createWithRef(
  require("./multi-line-text.scss"), "MultiLineText",
  function ({
    is = "div",
    justify = true,
    lineHeight = "normal",
    maxLineCount = null,
    children,
    ...rest
  }: {
    is?: string,
    justify?: boolean,
    lineHeight?: "normal" | "narrow" | "wide" | "normalFixed" | "narrowFixed" | "wideFixed",
    maxLineCount?: number | null,
    children?: ReactNode,
    className?: string,
    ref?: Ref<HTMLElement>
  } & AdditionalProps): ReactElement {

    const Is = is as any;

    return (
      <Is styleName="root" style={getStyle(maxLineCount)} {...data({justify, lineHeight, maxLineCount})} {...rest}>
        <span styleName="inner">
          {children}
        </span>
      </Is>
    );

  }
);

function getStyle(maxLineCount?: number | null): any {
  if (maxLineCount !== undefined && maxLineCount !== null) {
    return {"WebkitLineClamp": maxLineCount};
  } else {
    return undefined;
  }
}
