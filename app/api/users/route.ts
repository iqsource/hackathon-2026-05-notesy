import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

type User = { id: number; email: string; name: string; created_at: string };
type Note = {
  id: number;
  user_id: number;
  title: string;
  content: string;
  view_count: number;
  created_at: string;
};

export async function GET() {
  const db = getDb();
  const users = db.prepare("SELECT * FROM users ORDER BY id").all() as User[];

  const result = users.map((user) => {
    const notes = db
      .prepare("SELECT * FROM notes WHERE user_id = ? ORDER BY id DESC")
      .all(user.id) as Note[];
    return { ...user, notes };
  });

  return NextResponse.json({ users: result });
}
