// models/Post.js
import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  content: String,
  userId: String,
});

export default mongoose.models.Post || mongoose.model("Post", postSchema);