import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type GenerationRequest =
  | { type: "kanji"; count: number; category: string }
  | { type: "bunpou"; count: number; category: "N5" | "N4" | "N3" };

type BunpouLevel = Extract<GenerationRequest, { type: "bunpou" }>["category"];

type GeminiResponse = {
  candidates?: {
    content?: {
      parts?: { text?: string }[];
    };
  }[];
};

class GeminiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidRequest(value: unknown): value is GenerationRequest {
  if (!isRecord(value)) return false;
  if (value.type !== "kanji" && value.type !== "bunpou") return false;
  if (typeof value.count !== "number" || !Number.isInteger(value.count) || value.count < 1 || value.count > 10) return false;
  if (typeof value.category !== "string") return false;

  return value.type === "kanji"
    ? /^[A-Z]$/.test(value.category)
    : ["N5", "N4", "N3"].includes(value.category);
}

function readText(value: unknown, maxLength = 200): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length > 0 && text.length <= maxLength ? text : null;
}

async function fetchGemini(payload: object, apiKey: string): Promise<GeminiResponse> {
  const endpoint = new URL(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
  );
  endpoint.searchParams.set("key", apiKey);

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(30_000),
      });

      if (response.ok) return await response.json();
      if (response.status === 429) {
        throw new GeminiError("Batas penggunaan Gemini tercapai. Coba lagi nanti.", 429);
      }

      if (response.status < 500 || attempt === 2) {
        throw new GeminiError("Layanan Gemini gagal memproses permintaan.", 502);
      }
    } catch (error) {
      if (error instanceof GeminiError) throw error;
      if (attempt === 2) {
        throw new GeminiError("Tidak dapat menghubungi layanan Gemini.", 502);
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 2 ** attempt * 1000));
  }

  throw new GeminiError("Layanan Gemini gagal memproses permintaan.", 502);
}

function getGeneratedText(response: GeminiResponse): string {
  const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new GeminiError("Gemini tidak menghasilkan data soal.", 502);
  return text.replace(/```json|```/g, "").trim();
}

function parseKanjiEntries(value: unknown, count: number, category: string) {
  if (!Array.isArray(value) || value.length !== count) {
    throw new GeminiError("Gemini menghasilkan jumlah soal yang tidak sesuai.", 502);
  }

  return value.map((entry) => {
    if (!isRecord(entry)) throw new GeminiError("Format soal Kanji dari Gemini tidak valid.", 502);
    const kanji = readText(entry.kanji, 20);
    const hiragana = readText(entry.hiragana);
    const romaji = readText(entry.romaji);
    const arti = readText(entry.arti);
    if (!kanji || !hiragana || !romaji || !arti) {
      throw new GeminiError("Data soal Kanji dari Gemini tidak lengkap.", 502);
    }
    return { kanji, hiragana, romaji, arti, category };
  });
}

function parseBunpouEntries(value: unknown, count: number, level: BunpouLevel) {
  if (!Array.isArray(value) || value.length !== count) {
    throw new GeminiError("Gemini menghasilkan jumlah soal yang tidak sesuai.", 502);
  }

  return value.map((entry) => {
    if (!isRecord(entry)) throw new GeminiError("Format soal Bunpou dari Gemini tidak valid.", 502);
    const sentence = readText(entry.sentence);
    const translation = readText(entry.translation);
    const correctOption = readText(entry.correctOption);
    const optionTexts = Array.isArray(entry.options)
      ? entry.options.map((option) => readText(option, 100))
      : null;

    if (
      !sentence ||
      !translation ||
      !correctOption ||
      !optionTexts ||
      optionTexts.length !== 4 ||
      optionTexts.some((option) => option === null)
    ) {
      throw new GeminiError("Data soal Bunpou dari Gemini tidak valid.", 502);
    }

    const options = optionTexts.filter((option): option is string => option !== null);
    if (new Set(options).size !== 4 || !options.includes(correctOption)) {
      throw new GeminiError("Data soal Bunpou dari Gemini tidak valid.", 502);
    }

    return {
      sentence,
      translation,
      correctOption,
      options,
      level,
    };
  });
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "GEMINI_API_KEY belum dikonfigurasi." }, { status: 503 });
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request harus berupa JSON yang valid." }, { status: 400 });
  }

  if (!isValidRequest(input)) {
    return NextResponse.json({ error: "Parameter type, count, atau category tidak valid." }, { status: 400 });
  }

  const prompt = input.type === "kanji"
    ? `Buat ${input.count} soal kanji JFT kategori ${input.category}. Format JSON array: [{kanji, hiragana, romaji, arti}]`
    : `Buat ${input.count} soal bunpou level ${input.category}. Ada rumpang "___". Format JSON array: [{sentence, translation, options: [4], correctOption}]`;
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseMimeType: "application/json" },
  };

  try {
    const response = await fetchGemini(payload, apiKey);
    let generated: unknown;
    try {
      generated = JSON.parse(getGeneratedText(response));
    } catch (error) {
      if (error instanceof GeminiError) throw error;
      throw new GeminiError("Gemini mengirim data JSON yang tidak valid.", 502);
    }
    let count: number;
    if (input.type === "kanji") {
      const data = parseKanjiEntries(generated, input.count, input.category);
      await prisma.kanji.createMany({ data });
      count = data.length;
    } else {
      const data = parseBunpouEntries(generated, input.count, input.category);
      await prisma.bunpou.createMany({ data });
      count = data.length;
    }

    return NextResponse.json({
      success: true,
      count,
      message: "Soal berhasil dibuat!",
    });
  } catch (error) {
    console.error("API Generate Error:", error);
    const status = error instanceof GeminiError ? error.status : 500;
    const message = error instanceof GeminiError ? error.message : "Gagal menyimpan soal hasil generate.";
    return NextResponse.json({ error: message }, { status });
  }
}
