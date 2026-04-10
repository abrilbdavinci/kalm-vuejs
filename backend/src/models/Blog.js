import mongoose from "mongoose";
const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: String,
    credentials: String,
    image: String,
    content: String,
    description: String,
    type_id: Number,
    tags: [Number],
    is_premium: { type: Boolean, default: false },
    likes: { type: Number, default: 0 },
  },
  { timestamps: true },
);
export default mongoose.model("Blog", blogSchema);
