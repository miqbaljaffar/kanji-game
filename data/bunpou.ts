import { BunpouEntry } from "@/types";

import { bunpouDataPart01 } from "./bunpou/part01";
import { bunpouDataPart02 } from "./bunpou/part02";
import { bunpouDataPart03 } from "./bunpou/part03";

export const bunpouData: BunpouEntry[] = [
  ...bunpouDataPart01,
  ...bunpouDataPart02,
  ...bunpouDataPart03,
];
