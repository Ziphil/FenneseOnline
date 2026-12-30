//

import {ReactElement} from "react";
import {create} from "/source/component/create";
import {AdditionalProps, aria} from "/source/module/data";
import {PaginationButton} from "./pagination-button";


export const PaginationSideButton = create(
  require("./pagination-side-button.scss"), "PaginationSideButton",
  function ({
    page,
    position,
    onClick,
    ...rest
  }: {
    page: number,
    position: "first" | "last",
    onClick?: () => unknown,
    className?: string
  } & AdditionalProps): ReactElement {

    return (
      <div styleName="root" {...rest}>
        {(position === "last") && (
          <div styleName="ellipsis" {...aria({hidden: true})}>…</div>
        )}
        <PaginationButton page={page} onClick={onClick}/>
        {(position === "first") && (
          <div styleName="ellipsis" {...aria({hidden: true})}>…</div>
        )}
      </div>
    );

  }
);
