import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { note_id, author_name, body_html } = body as {
    note_id: number;
    author_name: string;
    body_html: string;
  };

  if (!note_id || !author_name || !body_html) {
    return NextResponse.json({ error: "missing fields" }, { status: 400 });
  }

  const db = getDb();
  const result = db
    .prepare(
      "INSERT INTO comments (note_id, author_name, body_html) VALUES (?, ?, ?)"
    )
    .run(note_id, author_name, body_html);

  return NextResponse.json({ id: result.lastInsertRowid }, { status: 201 });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const note_id = searchParams.get("note_id");

  if (!note_id) {
    return NextResponse.json({ error: "missing note_id" }, { status: 400 });
  }

  const db = getDb();
  const comments = db
    .prepare("SELECT * FROM comments WHERE note_id = ? ORDER BY id ASC")
    .all(note_id);

  return NextResponse.json({ comments });
}
