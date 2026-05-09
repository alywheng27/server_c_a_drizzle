import { desc, eq } from "drizzle-orm";
import { db } from "@/drizzle/db";
import { PostTable } from "@/drizzle/schema";
import type { Post } from "@/types/post";

export async function getAllPosts(): Promise<Post[]> {
  console.log(
    "[QUERY][GET_ALL_POSTS] Fetching every post from the database, ordered by created date",
  );
  try {
    const posts: Post[] = await db
      .select()
      .from(PostTable)
      .orderBy(desc(PostTable.created_at));
    console.log(
      `[QUERY][GET_ALL_POSTS] All posts retrieved successfully (${posts.length} row(s))`,
    );
    return posts;
  } catch (error) {
    console.error(
      "[QUERY][GET_ALL_POSTS] Database error while fetching all posts",
      error,
    );
    throw error;
  }
}

export async function getPostById(id: number): Promise<Post | null> {
  console.log(`[QUERY][GET_POST_BY_ID] Loading post where id equals ${id}`);
  try {
    const post: Post[] = await db
      .select()
      .from(PostTable)
      .where(eq(PostTable.id, id))
      .orderBy(desc(PostTable.created_at));
    const row = post[0] ?? null;
    if (row) {
      console.log(`[QUERY][GET_POST_BY_ID] Post retrieved successfully for id ${id}`);
    } else {
      console.log(
        `[QUERY][GET_POST_BY_ID] No post found for id ${id} (query finished without error)`,
      );
    }
    return row;
  } catch (error) {
    console.error(
      `[QUERY][GET_POST_BY_ID] Database error while loading post id ${id}`,
      error,
    );
    throw error;
  }
}

export async function createPost(title: string, body: string) {
  console.log("[QUERY][CREATE_POST] Inserting a new post row with title and body");
  try {
    await db.insert(PostTable).values({ title, body });
    console.log("[QUERY][CREATE_POST] New post inserted successfully");
    return { success: true, message: "Post created successfully" };
  } catch (error) {
    console.error("[QUERY][CREATE_POST] Database error while inserting post", error);
    throw error;
  }
}

export async function updatePost(id: number, title: string, body: string) {
  console.log(`[QUERY][UPDATE_POST] Updating existing post id ${id} with new title/body`);
  try {
    await db.update(PostTable).set({ title, body }).where(eq(PostTable.id, id));
    console.log(`[QUERY][UPDATE_POST] Post updated successfully for id ${id}`);
    return { success: true, message: "Post updated successfully" };
  } catch (error) {
    console.error(
      `[QUERY][UPDATE_POST] Database error while updating post id ${id}`,
      error,
    );
    throw error;
  }
}

export async function deletePost(id: number) {
  console.log(`[QUERY][DELETE_POST] Deleting post row with id ${id}`);
  try {
    await db.delete(PostTable).where(eq(PostTable.id, id));
    console.log(`[QUERY][DELETE_POST] Post deleted successfully for id ${id}`);
    return { success: true, message: "Post deleted successfully" };
  } catch (error) {
    console.error(
      `[QUERY][DELETE_POST] Database error while deleting post id ${id}`,
      error,
    );
    throw error;
  }
}
