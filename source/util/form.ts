//

import {SyntheticEvent} from "react";


export function preventDefault(event: SyntheticEvent): void {
  event.preventDefault();
}

/** 入力欄のキャレット位置 (範囲選択中ならその範囲) にテキストを挿入し、挿入したテキストの直後にキャレットを移動します。
 * `input` イベントを発火させるので、React の `onChange` や react-hook-form の `register` からはユーザーの入力と同様に扱われます。*/
export function insertTextAtCaret(element: HTMLInputElement | HTMLTextAreaElement, text: string): void {
  const start = element.selectionStart ?? element.value.length;
  const end = element.selectionEnd ?? start;
  element.setRangeText(text, start, end, "end");
  element.dispatchEvent(new Event("input", {bubbles: true}));
}
