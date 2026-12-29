//

import {ReactElement} from "react";
import {MultiLineText} from "/source/component/atom/multi-line-text";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const ErrorPage = create(
  null, "ErrorPage",
  function ({
  }: {
  }): ReactElement {

    const {trans} = useTrans("errorPage");

    return (
      <MultiLineText is="p">
        {trans("message")}
      </MultiLineText>
    );

  }
);
