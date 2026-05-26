import Link from "next/link";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

type Note = { id: number; title: string; content: string; user_id: number };

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const db = getDb();

  let notes: Note[];
  if (q) {
    const sql = `SELECT * FROM notes WHERE title LIKE '%${q}%' OR content LIKE '%${q}%' ORDER BY id DESC`;
    notes = db.prepare(sql).all() as Note[];
  } else {
    notes = db.prepare("SELECT * FROM notes ORDER BY id DESC").all() as Note[];
  }

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notesy</h1>
        <span className="text-sm text-zinc-500">{notes.length} notes</span>
      </header>

      <form action="/" method="get">
        <input
          name="q"
          defaultValue={q ?? ""}
          placeholder="Search notes..."
          className="w-full rounded border border-zinc-300 bg-white px-3 py-2"
        />
      </form>

      <ul className="space-y-2">
        {notes.map((n) => (
          <li key={n.id} className="rounded border border-zinc-200 bg-white p-4">
            <Link href={`/notes/${n.id}`} className="font-medium hover:underline">
              {n.title}
            </Link>
            <p className="text-sm text-zinc-600 mt-1 line-clamp-2">{n.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
