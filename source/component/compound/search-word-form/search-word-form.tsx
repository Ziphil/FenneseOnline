/* eslint-disable react/jsx-closing-bracket-location */

import {NormalWordParameter, WORD_MODES, WORD_TYPES, WordMode, WordType} from "ogorasso";
import {ReactElement} from "react";
import {Controller} from "react-hook-form";
import {WordModeSelect} from "/source/component/compound/word-mode-select";
import {WordTypeSelect} from "/source/component/compound/word-type-select";
import {create} from "/source/component/create";
import {useSearchForm} from "/source/hook/search-form";
import {AdditionalProps} from "/source/module/data";
import {DEFAULT_WORD_IGNORE_OPTIONS} from "/source/module/word-parameter";
import {preventDefault} from "/source/util/form";


export const SearchWordForm = create(
  null, "SearchWordForm",
  function ({
    parameter,
    onParameterCommit,
    ...rest
  }: {
    parameter: NormalWordParameter,
    onParameterCommit: (parameter: NormalWordParameter) => void,
    className?: string
  } & AdditionalProps): ReactElement {

    const {form} = useSearchForm({parameter, debouncedNames: ["text"], toFormValue, fromFormValue, onCommit: onParameterCommit});
    const {register, control} = form;

    return (
      <form onSubmit={preventDefault} {...rest}>
        <input type="search" {...register("text")}/>
        <div>
          <Controller name="mode" control={control} render={({field}) => (
            <WordModeSelect optionModes={WORD_MODES} kind="radio" mode={field.value} onSet={field.onChange}/>
          )}/>
          <Controller name="type" control={control} render={({field}) => (
            <WordTypeSelect optionTypes={WORD_TYPES} kind="radio" type={field.value} onSet={field.onChange}/>
          )}/>
        </div>
      </form>
    );

  }
);


function toFormValue(parameter: NormalWordParameter): SearchWordFormValue {
  const value = {
    text: parameter.text,
    mode: parameter.mode,
    type: parameter.type
  } satisfies SearchWordFormValue;
  return value;
}

function fromFormValue(value: SearchWordFormValue): NormalWordParameter {
  const parameter = new NormalWordParameter(value.text, value.mode, value.type, DEFAULT_WORD_IGNORE_OPTIONS);
  return parameter;
}

type SearchWordFormValue = {
  text: string,
  mode: WordMode,
  type: WordType
};
