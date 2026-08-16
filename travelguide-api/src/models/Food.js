import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

const Food = mongoose.model("Food", foodSchema);
export default Food;
