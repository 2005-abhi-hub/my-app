// app/api/signup/route.js
import User from "@/models/User";
import { connectDB } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await connectDB();
  const { email, password } = await req.json();

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({ email, password: hashed });

  return Response.json(user);
}