import type { JlptLevel } from "@/types";

export interface KanjiInput {
  kanji: string;
  hiragana: string;
  romaji: string;
  arti: string;
  category: string;
  level: JlptLevel;
}

export interface BunpouInput {
  sentence: string;
  translation: string;
  options: string[];
  correctOption: string;
  level: JlptLevel;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length > 0 && text.length <= maxLength ? text : null;
}

function optionalText(value: unknown, maxLength: number): string | null {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string" || value.length > maxLength) return null;
  return value.trim();
}

function isJlptLevel(value: unknown): value is JlptLevel {
  return value === "N5" || value === "N4" || value === "N3";
}

export function parseKanjiInput(value: unknown): KanjiInput | null {
  if (!isRecord(value) || !isJlptLevel(value.level)) return null;

  const kanji = requiredText(value.kanji, 20);
  const arti = requiredText(value.arti, 200);
  const category = requiredText(value.category, 50);
  const hiragana = optionalText(value.hiragana, 100);
  const romaji = optionalText(value.romaji, 100);
  if (!kanji || !arti || !category || hiragana === null || romaji === null) return null;

  return { kanji, arti, category, hiragana, romaji, level: value.level };
}

export function parseBunpouInput(value: unknown): BunpouInput | null {
  if (!isRecord(value) || !isJlptLevel(value.level) || !Array.isArray(value.options)) return null;

  const sentence = requiredText(value.sentence, 500);
  const translation = optionalText(value.translation, 500);
  const correctOption = requiredText(value.correctOption, 100);
  const options = value.options.map((option) => requiredText(option, 100));
  if (
    !sentence ||
    translation === null ||
    !correctOption ||
    options.length !== 4 ||
    options.some((option) => option === null) ||
    new Set(options).size !== 4 ||
    !options.includes(correctOption)
  ) {
    return null;
  }

  return {
    sentence,
    translation,
    correctOption,
    options: options.filter((option): option is string => option !== null),
    level: value.level,
  };
}

export function isRecordNotFound(error: unknown): boolean {
  return isRecord(error) && error.code === "P2025";
}
