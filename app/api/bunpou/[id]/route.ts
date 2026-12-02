import { NextResponse } from "next/server";
import { isRecordNotFound, parseBunpouInput } from "@/lib/apiValidation";
import { prisma } from "@/lib/prisma";

type RouteProps = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: RouteProps) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request harus berupa JSON yang valid." }, { status: 400 });
  }

  const data = parseBunpouInput(body);
  if (!data) {
    return NextResponse.json({ error: "Data bunpou tidak valid." }, { status: 400 });
  }

  try {
    const { id } = await params;
    const updatedBunpou = await prisma.bunpou.update({ where: { id }, data });
    return NextResponse.json(updatedBunpou);
  } catch (error) {
    if (isRecordNotFound(error)) {
      return NextResponse.json({ error: "Data bunpou tidak ditemukan." }, { status: 404 });
    }
    console.error("PUT Bunpou Error:", error);
    return NextResponse.json({ error: "Gagal memperbarui data bunpou." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteProps) {
  try {
    const { id } = await params;
    await prisma.bunpou.delete({ where: { id } });
    return NextResponse.json({ message: "Bunpou berhasil dihapus." });
  } catch (error) {
    if (isRecordNotFound(error)) {
      return NextResponse.json({ error: "Data bunpou tidak ditemukan." }, { status: 404 });
    }
    console.error("DELETE Bunpou Error:", error);
    return NextResponse.json({ error: "Gagal menghapus data bunpou." }, { status: 500 });
  }
}
