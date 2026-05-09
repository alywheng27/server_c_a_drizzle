import { type NextRequest, NextResponse } from "next/server";
import { deletePost, getPostById, updatePost } from "@/lib/posts";

type Params = { params: { id: string } };

// GET /api/posts/:id
export async function GET(_req: NextRequest, { params }: Params) {
  console.log(
    `[ROUTE][API_POST_BY_ID_GET] Incoming request — fetching single post id ${params.id}`,
  );
  try {
    const post = await getPostById(Number(params.id));
    if (!post) {
      console.error(
        `[ROUTE][API_POST_BY_ID_GET] Post not found — no row for id ${params.id}`,
      );
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    console.log(
      `[ROUTE][API_POST_BY_ID_GET] Post retrieved successfully for id ${params.id}`,
    );
    return NextResponse.json(post);
  } catch (error) {
    console.error(
      `[ROUTE][API_POST_BY_ID_GET] Unhandled error — failed while fetching post id ${params.id}`,
      error,
    );
    return NextResponse.json(
      { error: "Failed to fetch post" },
      { status: 500 },
    );
  }
}

// PUT /api/posts/:id
export async function PUT(req: NextRequest, { params }: Params) {
  console.log(
    `[ROUTE][API_POST_BY_ID_PUT] Incoming request — updating post id ${params.id} from JSON body`,
  );
  try {
    const { title, body } = await req.json();
    const post = await updatePost(Number(params.id), title, body);
    if (!post) {
      console.error(
        `[ROUTE][API_POST_BY_ID_PUT] Update target missing — no post found for id ${params.id}`,
      );
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    console.log(
      `[ROUTE][API_POST_BY_ID_PUT] Post updated successfully for id ${params.id}`,
    );
    return NextResponse.json(post);
  } catch (error) {
    console.error(
      `[ROUTE][API_POST_BY_ID_PUT] Unhandled error — failed while updating post id ${params.id}`,
      error,
    );
    return NextResponse.json(
      { error: "Failed to update post" },
      { status: 500 },
    );
  }
}

// DELETE /api/posts/:id
export async function DELETE(_req: NextRequest, { params }: Params) {
  console.log(
    `[ROUTE][API_POST_BY_ID_DELETE] Incoming request — deleting post id ${params.id}`,
  );
  try {
    const deleted = await deletePost(Number(params.id));
    if (!deleted) {
      console.error(
        `[ROUTE][API_POST_BY_ID_DELETE] Delete failed — no post found for id ${params.id}`,
      );
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    console.log(
      `[ROUTE][API_POST_BY_ID_DELETE] Post deleted successfully for id ${params.id} — returning 204`,
    );
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error(
      `[ROUTE][API_POST_BY_ID_DELETE] Unhandled error — failed while deleting post id ${params.id}`,
      error,
    );
    return NextResponse.json(
      { error: "Failed to delete post" },
      { status: 500 },
    );
  }
}