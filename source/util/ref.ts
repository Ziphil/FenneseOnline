//

import {Ref, RefCallback} from "react";


export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T> {
  return function (element: T | null): void {
    for (const ref of refs) {
      if (typeof ref === "function") {
        ref(element);
      } else if (ref !== null && ref !== undefined) {
        ref.current = element;
      }
    }
  };
}
