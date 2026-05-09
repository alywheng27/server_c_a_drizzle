import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostById } from "@/lib/posts";

export default async function PostPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const post = await getPostById(Number(id));
  if (!post) notFound();

  const formattedDate = new Date(post.created_at).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="page-container">
      <Link
        href="/posts"
        className="mb-8 inline-flex text-sm font-medium text-[color:var(--muted)] transition-colors hover:text-[color:var(--foreground)]"
      >
        ← Back to posts
      </Link>

      <article
        className="rounded-xl border px-6 py-8 sm:px-10 sm:py-10"
        style={{
          borderColor: "var(--border)",
          background: "var(--card)",
        }}
      >
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 border-b pb-8 text-sm text-[color:var(--muted)]" style={{ borderColor: "var(--border)" }}>
          Published {formattedDate}
        </p>
        <div className="mt-8 whitespace-pre-wrap text-base leading-relaxed text-[color:var(--foreground)]">
          {post.body}
        </div>
      </article>
    </main>
  );
}
