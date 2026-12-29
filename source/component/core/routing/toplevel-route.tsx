//

import {ReactElement, Suspense} from "react";
import {Outlet} from "react-router";
import {Page} from "/source/component/compound/page";
import {DictionaryRoot} from "/source/component/core/dictionary-root";
import {create} from "/source/component/create";
import {LoadingPage} from "/source/component/page/loading-page";


export const ToplevelRoute = create(
  null, "ToplevelRoute",
  function ({
  }: {
  }): ReactElement {

    return (
      <Page>
        <Suspense fallback={<LoadingPage/>}>
          <DictionaryRoot>
            <Outlet/>
          </DictionaryRoot>
        </Suspense>
      </Page>
    );

  }
);
