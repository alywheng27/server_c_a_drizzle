"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { postInsertSchema } from "@/drizzle/schema";
import { createPost, deletePost } from "@/lib/posts";

export async function createPostAction(formData: FormData) {
  console.log(
    "[ACTION][CREATE_POST_ACTION] Server action started — reading form fields",
  );
  const title = formData.get("title") as string;
  const body = formData.get("body") as string;

  const parsed = postInsertSchema.safeParse({
    title: title,
    body: body,
  });

  if (!parsed.success) {
    console.error(
      "[ACTION][CREATE_POST_ACTION] Form validation failed — title/body rejected by schema",
      parsed.error,
    );
    return { errors: parsed.error.flatten().fieldErrors };
  }

  try {
    await createPost(parsed.data.title, parsed.data.body);
    console.log(
      "[ACTION][CREATE_POST_ACTION] Post saved and /posts cache revalidated successfully — redirecting",
    );
    revalidatePath("/posts"); // bust the cache so list updates
  } catch (error) {
    console.error(
      "[ACTION][CREATE_POST_ACTION] Failed to create post or revalidate paths",
      error,
    );
    throw error;
  }
  redirect("/posts");
}

export async function deletePostAction(id: number) {
  console.log(
    `[ACTION][DELETE_POST_ACTION] Server action started — requesting delete for post id ${id}`,
  );
  try {
    await deletePost(id);
    console.log(
      `[ACTION][DELETE_POST_ACTION] Post id ${id} removed and /posts cache revalidated successfully`,
    );
    revalidatePath("/posts");
  } catch (error) {
    console.error(
      `[ACTION][DELETE_POST_ACTION] Failed to delete post id ${id} or revalidate paths`,
      error,
    );
    throw error;
  }
}
