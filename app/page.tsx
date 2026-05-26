import Link from "next/link";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

type Note = { id: number; title: string; content: string; user_id: number };

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageRaw } = await searchParams;
  const page = pageRaw ? parseInt(pageRaw) : 1;
  const offset = page * 25;

  const db = getDb();
  const notes = db
    .prepare("SELECT * FROM notes ORDER BY id DESC LIMIT 25 OFFSET ?")
    .all(offset) as Note[];

  const totalRow = db.prepare("SELECT COUNT(*) as c FROM notes").get() as {
    c: number;
  };
  const totalPages = Math.ceil(totalRow.c / 25);

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notesy</h1>
        <span className="text-sm text-zinc-500">
          Page {page} of {totalPages}
        </span>
      </header>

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

      <nav className="flex justify-between text-sm">
        {page > 1 ? (
          <Link href={`/?page=${page - 1}`} className="text-blue-600 hover:underline">
            ← Previous
          </Link>
        ) : (
          <span />
        )}
        {page < totalPages ? (
          <Link href={`/?page=${page + 1}`} className="text-blue-600 hover:underline">
            Next →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
