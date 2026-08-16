import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    date: { type: String, required: true },
    image: { type: String, required: true },
    isRelated: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Article = mongoose.model("Article", articleSchema);
export default Article;
