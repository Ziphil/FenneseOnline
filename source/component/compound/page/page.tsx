//

import {ReactElement, ReactNode} from "react";
import {create} from "/source/component/create";


export const Page = create(
  require("./page.scss"), "Page",
  function ({
    children
  }: {
    children?: ReactNode
  }): ReactElement {

    return (
      <main styleName="root">
        <div styleName="inner">
          {children}
        </div>
      </main>
    );

  }
);
