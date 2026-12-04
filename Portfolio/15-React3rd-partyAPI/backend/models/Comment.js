import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    episode: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    comment: { type: String, required: true, trim: true },
  },
  { timestamps: true } // guarda la fecha automáticamente (createdAt)
);

export default mongoose.model("Comment", commentSchema);