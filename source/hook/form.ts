//

import {useCallback, useMemo} from "react";
import {UseFormProps as RawFormConfig, UseFormReturn as UseRawFormReturn, useForm as useRawForm} from "react-hook-form";


export function useForm<V extends {}>(defaultValue: FormDefaultValue<V>, config: FormConfig<V>): UseFormReturn<V> {
  const form = useRawForm<V>({
    defaultValues: defaultValue as any,
    ...config
  });
  const resetAll = useCallback(function (): void {
    if (typeof defaultValue !== "function") {
      form.reset(defaultValue);
    } else {
      throw new Error("not supported");
    }
  }, [defaultValue, form]);
  return useMemo(() => ({...form, resetAll}), [form, resetAll]);
}

export type UseFormReturn<V extends {}> = UseRawFormReturn<V> & {resetAll: () => void};

export type FormDefaultValue<V extends {}> = V | ((payload?: unknown) => Promise<V>);
export type FormConfig<V extends {}> = Omit<RawFormConfig<V>, "defaultValues">;
