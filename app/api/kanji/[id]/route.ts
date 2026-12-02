import { NextResponse } from "next/server";
import { isRecordNotFound, parseKanjiInput } from "@/lib/apiValidation";
import { prisma } from "@/lib/prisma";

type RouteProps = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: RouteProps) {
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
    const { id } = await params;
    const updatedKanji = await prisma.kanji.update({ where: { id }, data });
    return NextResponse.json(updatedKanji);
  } catch (error) {
    if (isRecordNotFound(error)) {
      return NextResponse.json({ error: "Data kanji tidak ditemukan." }, { status: 404 });
    }
    console.error("PUT Kanji Error:", error);
    return NextResponse.json({ error: "Gagal memperbarui data kanji." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteProps) {
  try {
    const { id } = await params;
    await prisma.kanji.delete({ where: { id } });
    return NextResponse.json({ message: "Kanji berhasil dihapus." });
  } catch (error) {
    if (isRecordNotFound(error)) {
      return NextResponse.json({ error: "Data kanji tidak ditemukan." }, { status: 404 });
    }
    console.error("DELETE Kanji Error:", error);
    return NextResponse.json({ error: "Gagal menghapus data kanji." }, { status: 500 });
  }
}
