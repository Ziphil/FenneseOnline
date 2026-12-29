//

import {ReactElement} from "react";
import {SingleLineText} from "/source/component/atom/single-line-text";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const TopPage = create(
  null, "TopPage",
  function ({
  }: {
  }): ReactElement {

    const {trans} = useTrans("topPage");

    return (
      <SingleLineText>
        {trans("hello")}
      </SingleLineText>
    );

  }
);
