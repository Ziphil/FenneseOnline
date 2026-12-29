//

import {ReactElement, ReactNode} from "react";
import {create} from "/source/component/create";


export const Page = create(
  null, "Page",
  function ({
    children
  }: {
    children?: ReactNode
  }): ReactElement {

    return (
      <div>
        {children}
      </div>
    );

  }
);
