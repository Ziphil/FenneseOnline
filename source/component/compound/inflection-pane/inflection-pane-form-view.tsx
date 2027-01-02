//

import {ReactElement} from "react";
import {create} from "/source/component/create";


export const InflectionPaneFormView = create(
  null, "InflectionPaneFormView",
  function ({
    children
  }: {
    children: string | undefined
  }): ReactElement {

    return (children) ? (
      <span className="sans">{children}</span>
    ) : (
      <span>—</span>
    );

  }
);
