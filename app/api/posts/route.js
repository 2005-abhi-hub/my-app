// app/api/posts/route.js
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";

export async function POST(req) {
  await connectDB();
  const body = await req.json();

  const post = await Post.create(body);

  return Response.json(post);
}