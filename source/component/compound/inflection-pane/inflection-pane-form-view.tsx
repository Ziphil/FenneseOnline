//

import {ReactElement} from "react";
import {create} from "/source/component/create";
import {data} from "/source/module/data";


export const InflectionPaneFormView = create(
  require("./inflection-pane-form-view.scss"), "InflectionPaneFormView",
  function ({
    actual = true,
    children
  }: {
    actual?: boolean,
    children: string | undefined
  }): ReactElement {

    return (children) ? (
      <span styleName="root" className="sans" {...data({actual})}>
        {children}
      </span>
    ) : (
      <span>—</span>
    );

  }
);
