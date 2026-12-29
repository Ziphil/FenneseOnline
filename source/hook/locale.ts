//

import {Dispatch, useContext} from "react";
import {IntlShape} from "react-intl";
import {localeRootContext} from "/source/component/core/locale-root";
import {Locale} from "/source/module/message";


export function useLocale(): Locale {
  const {locale} = useContext(localeRootContext);
  return locale;
}

export function useChangeLocale(): Dispatch<Locale> {
  const {changeLocale} = useContext(localeRootContext);
  return changeLocale;
}

export function useIntl(): IntlShape {
  const {intl} = useContext(localeRootContext);
  return intl;
}
