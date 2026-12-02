import { BunpouDictionaryEntry } from "@/types";

import { bunpouDictionaryDataPart01 } from "./bunpouDictionary/part01";
import { bunpouDictionaryDataPart02 } from "./bunpouDictionary/part02";
import { bunpouDictionaryDataPart03 } from "./bunpouDictionary/part03";
import { bunpouDictionaryDataPart04 } from "./bunpouDictionary/part04";
import { bunpouDictionaryDataPart05 } from "./bunpouDictionary/part05";
import { bunpouDictionaryDataPart06 } from "./bunpouDictionary/part06";
import { bunpouDictionaryDataPart07 } from "./bunpouDictionary/part07";

export const bunpouDictionaryData: BunpouDictionaryEntry[] = [
  ...bunpouDictionaryDataPart01,
  ...bunpouDictionaryDataPart02,
  ...bunpouDictionaryDataPart03,
  ...bunpouDictionaryDataPart04,
  ...bunpouDictionaryDataPart05,
  ...bunpouDictionaryDataPart06,
  ...bunpouDictionaryDataPart07,
];
