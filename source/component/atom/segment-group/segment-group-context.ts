//

import {createContext} from "react";


export const segmentGroupContext = createContext<SegmentGroupContextValue>({
  name: "",
  value: "",
  onSet: () => undefined
});
export const SegmentGroupContextProvider = segmentGroupContext["Provider"];

type SegmentGroupContextValue = {
  name: string,
  value: string,
  onSet: (value: string) => void
};