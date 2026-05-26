import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { logSearch } from "@/lib/email";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";

  const db = getDb();
  const sql = `SELECT id, title, content FROM notes WHERE title LIKE '%${q}%' OR content LIKE '%${q}%' ORDER BY id DESC`;
  const results = db.prepare(sql).all();

  logSearch(q, results.length);

  return NextResponse.json({ q, results });
}
