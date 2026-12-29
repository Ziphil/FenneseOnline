//

import {Fragment, ReactElement, ReactNode} from "react";
import {create} from "/source/component/create";
import {useLoadDictionary} from "/source/hook/dictionary";


export const DictionaryRoot = create(
  null, "DictionaryRoot",
  function ({
    children
  }: {
    children?: ReactNode
  }): ReactElement {

    useLoadDictionary();

    return (
      <Fragment>
        {children}
      </Fragment>
    );

  }
);
