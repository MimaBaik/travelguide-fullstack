import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    ticket: { type: String, default: "Gratis" },
    category: { type: String, default: "Wisata Alam" },
    hours: { type: String, default: "Buka 24 Jam" },
    bestFor: { type: String, default: "" },
    image: { type: String, required: true },
    gallery: { type: [String], default: [] },
    description: { type: String, default: "" },
    facilities: { type: [String], default: [] },
    lat: { type: Number },
    lng: { type: Number },
  },
  { timestamps: true }
);

const Destination = mongoose.model("Destination", destinationSchema);
export default Destination;
