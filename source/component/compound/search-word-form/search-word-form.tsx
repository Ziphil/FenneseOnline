/* eslint-disable react/jsx-closing-bracket-location */

import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faKeyboard} from "@fortawesome/sharp-light-svg-icons";
import {NormalWordParameter, WordMode, WordParameter, WordType} from "ogorasso";
import {ReactElement, useCallback, useRef, useState} from "react";
import {Controller} from "react-hook-form";
import {Input} from "/source/component/atom/input";
import {KeyboardPane} from "/source/component/compound/keyboard-pane";
import {WordModeSelect} from "/source/component/compound/word-mode-select";
import {WordTypeSelect} from "/source/component/compound/word-type-select";
import {create} from "/source/component/create";
import {useSearchForm} from "/source/hook/search-form";
import {useTrans} from "/source/hook/translation";
import {AdditionalProps, aria, data} from "/source/module/data";
import {DEFAULT_WORD_IGNORE_OPTIONS, toNormalWordParameter} from "/source/module/word-parameter";
import {preventDefault} from "/source/util/form";
import {mergeRefs} from "/source/util/ref";


export const SearchWordForm = create(
  require("./search-word-form.scss"), "SearchWordForm",
  function ({
    parameter,
    onParameterCommit,
    ...rest
  }: {
    parameter: WordParameter,
    onParameterCommit: (parameter: WordParameter) => void,
    className?: string
  } & AdditionalProps): ReactElement {

    const {trans} = useTrans("searchWordForm");

    const {form} = useSearchForm({parameter, debouncedNames: ["text"], toFormValue, fromFormValue, onCommit: onParameterCommit});
    const {register, control} = form;
    const {ref: textRef, ...textField} = register("text");

    const inputRef = useRef<HTMLInputElement>(null);

    const [showKeyboard, setShowKeyboard] = useState(false);
    const toggleShowKeyboard = useCallback(function (): void {
      setShowKeyboard((showKeyboard) => !showKeyboard);
    }, []);

    return (
      <form styleName="root" onSubmit={preventDefault} {...rest}>
        <div styleName="input-container">
          <Input styleName="input" type="search" ref={mergeRefs(textRef, inputRef)} {...textField}/>
          <button
            styleName="input-button"
            type="button"
            onClick={toggleShowKeyboard}
            {...aria({label: trans(`keyboard.${showKeyboard ? "hide" : "show"}`), expanded: showKeyboard})}
          >
            <FontAwesomeIcon icon={faKeyboard}/>
          </button>
        </div>
        <div styleName="keyboard" {...data({shown: showKeyboard})}>
          <div styleName="keyboard-inner">
            <KeyboardPane targetRef={inputRef}/>
          </div>
        </div>
        <div styleName="select">
          <Controller name="mode" control={control} render={({field}) => (
            <WordModeSelect optionModes={OPTION_WORD_MODES} kind="radio" mode={field.value} onSet={field.onChange}/>
          )}/>
          <Controller name="type" control={control} render={({field}) => (
            <WordTypeSelect optionTypes={OPTION_WORD_TYPES} kind="radio" type={field.value} onSet={field.onChange}/>
          )}/>
        </div>
      </form>
    );

  }
);


const OPTION_WORD_MODES = ["both", "spelling", "term"] as const;
const OPTION_WORD_TYPES = ["prefix", "exact", "part", "regular"] as const;

function toFormValue(parameter: WordParameter): SearchWordFormValue {
  const normalParameter = toNormalWordParameter(parameter);
  const value = {
    text: normalParameter.text,
    mode: normalParameter.mode,
    type: normalParameter.type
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
