//

import {ReactElement} from "react";
import {Outlet} from "react-router";
import {create} from "/source/component/create";


export const ToplevelRoute = create(
  null, "ToplevelRoute",
  function ({
  }: {
  }): ReactElement {

    return (
      <Outlet/>
    );

  }
);
