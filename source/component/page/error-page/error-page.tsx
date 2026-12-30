//

import {ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const ErrorPage = create(
  null, "ErrorPage",
  function ({
  }: {
  }): ReactElement {

    const {trans} = useTrans("errorPage");

    return (
      <p>
        {trans("message")}
      </p>
    );

  }
);
