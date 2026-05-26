"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CommentForm({ noteId }: { noteId: number }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        note_id: noteId,
        author_name: name,
        body_html: body,
      }),
    });
    setName("");
    setBody("");
    setSubmitting(false);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="rounded border border-zinc-200 bg-white p-4 space-y-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        className="w-full rounded border border-zinc-300 px-3 py-2"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write a comment (HTML allowed for formatting)..."
        rows={3}
        className="w-full rounded border border-zinc-300 px-3 py-2"
      />
      <button
        type="submit"
        disabled={submitting}
        className="rounded bg-zinc-900 text-white px-4 py-2 text-sm disabled:opacity-50"
      >
        {submitting ? "Posting..." : "Post comment"}
      </button>
    </form>
  );
}
