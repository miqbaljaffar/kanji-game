import { NextResponse } from "next/server";
import { parseKanjiInput } from "@/lib/apiValidation";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const kanjis = await prisma.kanji.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(kanjis);
  } catch (error) {
    console.error("GET Kanji Error:", error);
    return NextResponse.json({ error: "Gagal mengambil data kanji." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request harus berupa JSON yang valid." }, { status: 400 });
  }

  const data = parseKanjiInput(body);
  if (!data) {
    return NextResponse.json({ error: "Data kanji tidak valid." }, { status: 400 });
  }

  try {
    const newKanji = await prisma.kanji.create({ data });
    return NextResponse.json(newKanji, { status: 201 });
  } catch (error) {
    console.error("POST Kanji Error:", error);
    return NextResponse.json({ error: "Gagal membuat data kanji." }, { status: 500 });
  }
}
