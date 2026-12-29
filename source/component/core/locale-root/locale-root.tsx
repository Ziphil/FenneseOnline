//

import {ReactElement, ReactNode} from "react";
import {create} from "/source/component/create";
import {Locale} from "/source/module/message";
import {LocaleRootContextProvider, useLocaleRootContextValue} from "./locale-root-context";


export const LocaleRoot = create(
  null, "LocaleRoot",
  function ({
    initialLocale = "ja",
    children
  }: {
    initialLocale?: Locale,
    children?: ReactNode
  }): ReactElement | null {

    const contextValue = useLocaleRootContextValue(initialLocale);

    return (contextValue !== null) ? (
      <LocaleRootContextProvider value={contextValue}>
        {children}
      </LocaleRootContextProvider>
    ) : null;

  }
);
