"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { createPostAction } from "@/actions/posts";

type PostFieldErrors = Partial<Record<"title" | "body", string[]>>;

export default function PostForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<PostFieldErrors>({});

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await createPostAction(formData);
      if (result?.errors) {
        setError(result.errors);
      }
    });
  }

  return (
    <form action={handleSubmit} className="flex flex-col gap-6">
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="title">
          Title
        </label>
        <input
          name="title"
          id="title"
          type="text"
          autoComplete="off"
          className="input-control"
          aria-invalid={error?.title ? "true" : "false"}
          aria-describedby={error?.title ? "title-error" : undefined}
          placeholder="e.g. Weekly update"
        />
        {error?.title && (
          <p id="title-error" className="field-error" role="alert">
            {error.title[0]}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="body">
          Body
        </label>
        <textarea
          name="body"
          id="body"
          rows={8}
          className="input-control min-h-[180px] resize-y"
          aria-invalid={error?.body ? "true" : "false"}
          aria-describedby={error?.body ? "body-error" : undefined}
          placeholder="Write your content here…"
        />
        {error?.body && (
          <p id="body-error" className="field-error" role="alert">
            {error.body[0]}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-end" style={{ borderColor: "var(--border)" }}>
        <Link href="/posts" className="btn-secondary order-2 w-full sm:order-1 sm:w-auto">
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="btn-primary order-1 w-full disabled:pointer-events-none disabled:opacity-50 sm:order-2 sm:w-auto"
        >
          {isPending ? "Saving…" : "Create post"}
        </button>
      </div>
    </form>
  );
}
