import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { CommentForm } from "./comment-form";

type Note = {
  id: number;
  user_id: number;
  title: string;
  content: string;
  view_count: number;
  created_at: string;
};

type Comment = {
  id: number;
  note_id: number;
  author_name: string;
  body_html: string;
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

  const comments = db
    .prepare("SELECT * FROM comments WHERE note_id = ? ORDER BY id ASC")
    .all(id) as Comment[];

  return (
    <div className="space-y-4">
      <Link href="/" className="text-sm text-zinc-500 hover:underline">
        ← back
      </Link>
      <article className="rounded border border-zinc-200 bg-white p-6">
        <h1 className="text-xl font-bold mb-2">{note.title}</h1>
        <p className="whitespace-pre-wrap">{note.content}</p>
        <footer className="mt-4 text-xs text-zinc-500">
          Created {note.created_at} · {note.view_count} views
        </footer>
      </article>

      <section className="space-y-3">
        <h2 className="font-semibold">Comments ({comments.length})</h2>
        {comments.map((c) => (
          <div
            key={c.id}
            className="rounded border border-zinc-200 bg-white p-4"
          >
            <div className="text-sm font-medium">{c.author_name}</div>
            <div
              className="text-sm text-zinc-700 mt-1"
              dangerouslySetInnerHTML={{ __html: c.body_html }}
            />
            <div className="text-xs text-zinc-400 mt-2">{c.created_at}</div>
          </div>
        ))}
        <CommentForm noteId={note.id} />
      </section>
    </div>
  );
}
