//

import {ReactElement, useState} from "react";
import {SearchWordForm} from "/source/component/compound/search-word-form";
import {create} from "/source/component/create";
import {createDefaultWordParameter} from "/source/module/word-parameter";


export const TopPage = create(
  null, "TopPage",
  function ({
  }: {
  }): ReactElement {

    const [parameter, setParameter] = useState(createDefaultWordParameter);

    return (
      <div>
        <SearchWordForm parameter={parameter} onParameterCommit={setParameter}/>
      </div>
    );

  }
);
