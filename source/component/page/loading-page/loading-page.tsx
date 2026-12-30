//

import {ReactElement} from "react";
import {Logo} from "/source/component/atom/logo";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {aria} from "/source/module/data";


export const LoadingPage = create(
  require("./loading-page.scss"), "LoadingPage",
  function ({
  }: {
  }): ReactElement {

    const {trans} = useTrans("loadingPage");

    return (
      <div styleName="root" role="status" {...aria({label: trans("message")})}>
        <Logo styleName="logo"/>
      </div>
    );

  }
);
