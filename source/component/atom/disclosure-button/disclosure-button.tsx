//

import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleDown} from "@fortawesome/sharp-light-svg-icons";
import {ReactElement, ReactNode, useCallback} from "react";
import {create} from "/source/component/create";
import {AdditionalProps, aria, data} from "/source/module/data";


export const DisclosureButton = create(
  require("./disclosure-button.scss"), "DisclosureButton",
  function ({
    open,
    setOpen,
    showLabel,
    hideLabel,
    ...rest
  }: {
    open: boolean,
    setOpen: (open: boolean) => unknown,
    showLabel: ReactNode,
    hideLabel: ReactNode,
    className?: string
  } & AdditionalProps): ReactElement {

    const handleClick = useCallback(function (): void {
      setOpen(!open);
    }, [open, setOpen]);

    return (
      <button styleName="root" type="button" onClick={handleClick} {...aria({expanded: open})} {...rest}>
        <span styleName="label" {...data({shown: !open})}>{showLabel}</span>
        <span styleName="label" {...data({shown: open})}>{hideLabel}</span>
        <FontAwesomeIcon styleName="icon" icon={faAngleDown}/>
      </button>
    );

  }
);
