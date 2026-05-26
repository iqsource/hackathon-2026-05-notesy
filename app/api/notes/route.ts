import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  const db = getDb();
  const notes = db.prepare("SELECT * FROM notes ORDER BY id DESC").all();
  return NextResponse.json({ notes });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { user_id, title, content } = body as {
    user_id: number;
    title: string;
    content: string;
  };

  if (!user_id || !title || !content) {
    return NextResponse.json({ error: "missing fields" }, { status: 400 });
  }

  const db = getDb();
  const result = db
    .prepare("INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)")
    .run(user_id, title, content);

  return NextResponse.json({ id: result.lastInsertRowid }, { status: 201 });
}
