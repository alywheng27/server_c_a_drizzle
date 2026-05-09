import Link from "next/link";
import PostForm from "@/components/PostForm";

export default function NewPostPage() {
  return (
    <main className="page-container">
      <div className="mb-10">
        <Link
          href="/posts"
          className="text-sm font-medium text-[color:var(--muted)] transition-colors hover:text-[color:var(--foreground)]"
        >
          ← Back to posts
        </Link>
        <h1 className="page-title mt-6">New post</h1>
        <p className="page-description">
          Add a title and body. You can edit or remove posts from the list
          later.
        </p>
      </div>

      <div
        className="rounded-xl border p-6 sm:p-8"
        style={{
          borderColor: "var(--border)",
          background: "var(--card)",
        }}
      >
        <PostForm />
      </div>
    </main>
  );
}
