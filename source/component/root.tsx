//

import {ReactElement} from "react";
import {Routing} from "/source/component/core/routing";
import {create} from "/source/component/create";


require("./root.scss");


export const Root = create(
  null, "Root",
  function ({
  }: {
  }): ReactElement {

    return (
      <Routing/>
    );

  }
);
