import mongoose from "mongoose";

const expertSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    category: { type: String, required: true, index: true },
    experience: { type: Number, required: true },
    rating: { type: Number, default: 5 },
    slots: [
      {
        date: String,
        timeSlots: [String],
      },
    ],
  },
  { timestamps: true }
);

expertSchema.index({ name: "text" });

const Expert = mongoose.model("Expert", expertSchema);
export default Expert;