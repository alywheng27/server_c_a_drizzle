import { type NextRequest, NextResponse } from "next/server";
import { postInsertSchema } from "@/drizzle/schema";
import { createPost, getAllPosts } from "@/lib/posts";

// GET /api/posts
export async function GET() {
  console.log("[ROUTE][API_POSTS_COLLECTION_GET] Incoming request — listing all posts");
  try {
    const posts = await getAllPosts();
    console.log(
      `[ROUTE][API_POSTS_COLLECTION_GET] Posts list retrieved successfully (${posts.length} post(s)); sending JSON`,
    );
    return NextResponse.json(posts);
  } catch (error) {
    console.error(
      "[ROUTE][API_POSTS_COLLECTION_GET] Unhandled error — failed to fetch posts collection",
      error,
    );
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 },
    );
  }
}

// POST /api/posts
export async function POST(req: NextRequest) {
  console.log(
    "[ROUTE][API_POSTS_COLLECTION_POST] Incoming request — creating a post from JSON body",
  );
  try {
    const { title, body } = await req.json();

    if (!title || !body) {
      console.error(
        "[ROUTE][API_POSTS_COLLECTION_POST] Bad request — title and body are both required",
      );
      return NextResponse.json(
        { error: "Title and body are required" },
        { status: 400 },
      );
    }

    const parsed = postInsertSchema.safeParse({
      title: title,
      body: body,
    });

    if (!parsed.success) {
      console.error(
        "[ROUTE][API_POSTS_COLLECTION_POST] Validation failed — payload does not match schema",
        parsed.error,
      );
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const post = await createPost(parsed.data.title, parsed.data.body);
    console.log(
      "[ROUTE][API_POSTS_COLLECTION_POST] Post created successfully — returning 201 with payload",
    );
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error(
      "[ROUTE][API_POSTS_COLLECTION_POST] Unhandled error — failed to create post",
      error,
    );
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 },
    );
  }
}
