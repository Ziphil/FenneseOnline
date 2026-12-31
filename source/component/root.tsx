//

import {QueryClientProvider} from "@tanstack/react-query";
import {ReactElement} from "react";
import {LocaleRoot} from "/source/component/core/locale-root";
import {Routing} from "/source/component/core/routing";
import {create} from "/source/component/create";
import {queryClient} from "/source/hook/request";


require("./reset.scss");
require("./function.scss");
require("./font.scss");
require("./token.scss");
require("./root.scss");


export const Root = create(
  null, "Root",
  function ({
  }: {
  }): ReactElement {

    return (
      <QueryClientProvider client={queryClient}>
        <LocaleRoot>
          <Routing/>
        </LocaleRoot>
      </QueryClientProvider>
    );

  }
);
