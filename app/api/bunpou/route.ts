import { NextResponse } from "next/server";
import { parseBunpouInput } from "@/lib/apiValidation";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const bunpous = await prisma.bunpou.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(bunpous);
  } catch (error) {
    console.error("GET Bunpou Error:", error);
    return NextResponse.json({ error: "Gagal mengambil data bunpou." }, { status: 500 });
  }
}

export async function POST(request: Request) {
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
    const newBunpou = await prisma.bunpou.create({ data });
    return NextResponse.json(newBunpou, { status: 201 });
  } catch (error) {
    console.error("POST Bunpou Error:", error);
    return NextResponse.json({ error: "Gagal membuat data bunpou." }, { status: 500 });
  }
}
