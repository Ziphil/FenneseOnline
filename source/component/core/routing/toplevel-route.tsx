//

import {ReactElement} from "react";
import {Outlet} from "react-router";
import {Page} from "/source/component/compound/page";
import {create} from "/source/component/create";


export const ToplevelRoute = create(
  null, "ToplevelRoute",
  function ({
  }: {
  }): ReactElement {

    return (
      <Page>
        <Outlet/>
      </Page>
    );

  }
);
