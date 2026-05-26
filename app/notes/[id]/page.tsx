import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";

type Note = {
  id: number;
  user_id: number;
  title: string;
  content: string;
  view_count: number;
  created_at: string;
};

export const dynamic = "force-dynamic";

export default async function NotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = getDb();
  const note = db.prepare("SELECT * FROM notes WHERE id = ?").get(id) as
    | Note
    | undefined;

  if (!note) return notFound();

  const current = db
    .prepare("SELECT view_count FROM notes WHERE id = ?")
    .get(id) as { view_count: number };
  db.prepare("UPDATE notes SET view_count = ? WHERE id = ?").run(
    current.view_count + 1,
    id
  );

  return (
    <div className="space-y-4">
      <Link href="/" className="text-sm text-zinc-500 hover:underline">
        ← back
      </Link>
      <article className="rounded border border-zinc-200 bg-white p-6">
        <h1 className="text-xl font-bold mb-2">{note.title}</h1>
        <p className="whitespace-pre-wrap">{note.content}</p>
        <footer className="mt-4 text-xs text-zinc-500">
          Created {note.created_at} · {note.view_count + 1} views
        </footer>
      </article>
    </div>
  );
}
