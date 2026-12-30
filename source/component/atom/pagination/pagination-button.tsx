//

import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowLeft, faArrowRight} from "@fortawesome/sharp-light-svg-icons";
import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {AdditionalProps, aria, data} from "/source/module/data";


export const PaginationButton = create(
  require("./pagination-button.scss"), "PaginationButton",
  function ({
    page,
    current,
    disabled,
    onClick,
    ...rest
  }: {
    page: number | "previous" | "next",
    current?: boolean,
    disabled?: boolean,
    onClick?: () => unknown,
    className?: string
  } & AdditionalProps): ReactElement {

    const {trans, transNumber} = useTrans("pagination");

    const numeric = typeof page === "number";

    return (
      <button
        styleName="root"
        type="button"
        disabled={disabled}
        onClick={onClick}
        {...data({numeric, current})}
        {...aria({
          label: (numeric) ? trans("page", {number: page + 1}) : trans(page),
          current: (current) ? "page" : undefined
        })}
        {...rest}
      >
        {(numeric) ? transNumber(page + 1) : <FontAwesomeIcon icon={(page === "previous") ? faArrowLeft : faArrowRight}/>}
      </button>
    );

  }
);
