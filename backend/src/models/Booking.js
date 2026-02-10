import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },

    bookingDate: { type: Date, required: true },
    startTime: { type: String, required: true },   // "14:00"
    endTime: { type: String, required: true },     // calculated from duration

    pricingModel: { type: String, enum: ["FIXED","INSPECTION","CONSULTATION"], required: true },
    priceAtBooking: { type: Number, required: true },

    status: { type: String, enum: ["PENDING","CONFIRMED","CANCELLED","COMPLETED", "IN_PROGRESS"], default: "PENDING" },

    address: {
      city: String,
      area: String,
      notes: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
