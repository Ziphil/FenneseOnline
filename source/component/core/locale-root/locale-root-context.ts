//

import {Dispatch, createContext, useCallback, useEffect, useMemo, useState} from "react";
import {IntlShape, createIntl, createIntlCache} from "react-intl";
import {messageInventory} from "/source/message";
import type {Locale} from "/source/module/message";
import {getMessages} from "/source/module/message";


export type LocaleRootContextValue = {
  locale: Locale,
  changeLocale: Dispatch<Locale>,
  intl: IntlShape
};

export const localeRootContext = createContext<LocaleRootContextValue>({
  locale: "ja",
  changeLocale: () => null,
  intl: createIntl({locale: "ja", messages: {}, onError: () => null})
});
export const LocaleRootContextProvider = localeRootContext["Provider"];

const LOCALE_STORAGE_KEY = "fennese-locale";

export function useLocaleRootContextValue(initialLocale: Locale): LocaleRootContextValue | null {
  const [locale, setLocale] = useState(() => getInitialLocale(initialLocale));
  const [intl, setIntl] = useState<IntlShape | null>(null);
  const [intlError, setIntlError] = useState<unknown>(null);
  const changeLocale = useCallback(function (locale: Locale): void {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    setLocale(locale);
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute("lang", locale);
  }, [locale]);
  useEffect(() => {
    let cancelled = false;
    getIntl(locale).then((nextIntl) => {
      if (!cancelled) {
        setIntl(nextIntl);
      }
    }, (error) => {
      if (!cancelled) {
        setIntlError(error);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [locale]);
  if (intlError !== null) {
    throw intlError;
  }
  const value = useMemo(() => (intl !== null) ? {locale, changeLocale, intl} : null, [locale, changeLocale, intl]);
  return value;
}

function getInitialLocale(initialLocale: Locale): Locale {
  const storedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
  return storedLocale ?? initialLocale;
}

async function getIntl(locale: Locale): Promise<IntlShape> {
  const messages = await getMessages(messageInventory, locale);
  const intl = createIntl({locale, messages, onError: () => null}, createIntlCache());
  return intl;
}
