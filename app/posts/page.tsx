import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export default async function PostsPage() {
  const posts = await getAllPosts(); // direct DB call — no API round-trip

  return (
    <main className="page-container">
      <header className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="page-title">Posts</h1>
          <p className="page-description">
            Browse and manage your articles. Changes save to the database
            immediately.
          </p>
        </div>
        <Link href="/posts/new" className="btn-primary shrink-0">
          New post
        </Link>
      </header>

      {posts.length === 0 ? (
        <div
          className="rounded-xl border px-8 py-14 text-center"
          style={{
            borderColor: "var(--border)",
            background: "var(--card)",
          }}
        >
          <p className="font-medium text-[color:var(--foreground)]">
            No posts yet
          </p>
          <p className="mt-2 text-sm text-[color:var(--muted)]">
            Create your first post to see it listed here.
          </p>
          <Link
            href="/posts/new"
            className="btn-primary mt-6 inline-flex sm:mt-8"
          >
            Create post
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-3 sm:gap-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </ul>
      )}
    </main>
  );
}
