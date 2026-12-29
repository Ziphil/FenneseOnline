//

import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const LoadingPage = create(
  null, "LoadingPage",
  function ({
  }: {
  }): ReactElement {

    const {trans} = useTrans("loadingPage");

    return (
      <div>
        {trans("message")}
      </div>
    );

  }
);
