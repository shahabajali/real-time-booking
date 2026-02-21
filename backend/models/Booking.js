import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    expert: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Expert",
      required: true,
    },
    name: String,
    email: { type: String, index: true },
    phone: String,
    date: String,
    timeSlot: String,
    notes: String,
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed"],
      default: "Confirmed",
    },
  },
  { timestamps: true }
);

bookingSchema.index(
  { expert: 1, date: 1, timeSlot: 1 },
  { unique: true }
);

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;