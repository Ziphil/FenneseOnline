/* eslint-disable react-hooks/exhaustive-deps */

import type {DebouncedFunc} from "lodash-es";
import debounce from "lodash-es/debounce";
import {DependencyList, useEffect, useMemo} from "react";


export function useDebouncedCallback<C extends (...args: Array<never>) => unknown>(callback: C, duration: number, dependencies: DependencyList): DebouncedFunc<C> {
  const debouncedCallback = useMemo(() => debounce(callback, duration), [duration, ...dependencies]);
  useEffect(() => {
    debouncedCallback.cancel();
  }, [debouncedCallback]);
  return debouncedCallback;
}
