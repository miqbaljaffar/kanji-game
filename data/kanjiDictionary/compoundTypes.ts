export interface CompoundBreakdown {
  level: "N5" | "N4" | "N3";
  reading?: string;
  meaning?: string;
  components: Array<{ char: string; meaning: string; onyomi?: string; kunyomi?: string }>;
  mnemonic?: string;
  exampleSentence?: { japanese: string; hiragana: string; translation: string };
}
