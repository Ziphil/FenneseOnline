//

import {ReactElement} from "react";
import {LocaleRoot} from "/source/component/core/locale-root";
import {Routing} from "/source/component/core/routing";
import {create} from "/source/component/create";


require("./reset.scss");
require("./token.scss");
require("./root.scss");


export const Root = create(
  null, "Root",
  function ({
  }: {
  }): ReactElement {

    return (
      <LocaleRoot>
        <Routing/>
      </LocaleRoot>
    );

  }
);
