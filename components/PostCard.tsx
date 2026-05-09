import Link from "next/link";
import { deletePostAction } from "@/actions/posts";
import type { Post } from "@/types/post";

export default function PostCard({ post }: { post: Post }) {
  const formattedDate = new Date(post.created_at).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <li className="post-card flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 flex-1">
        <Link
          href={`/posts/${post.id}`}
          className="font-semibold text-[color:var(--foreground)] transition-colors hover:opacity-80"
        >
          {post.title}
        </Link>
        <p className="mt-1.5 text-sm text-[color:var(--muted)]">
          {formattedDate}
        </p>
      </div>
      <form
        action={deletePostAction.bind(null, post.id)}
        className="shrink-0 sm:pt-0.5"
      >
        <button type="submit" className="btn-ghost-danger">
          Delete
        </button>
      </form>
    </li>
  );
}
