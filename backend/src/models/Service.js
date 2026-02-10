import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    category: {
      type: String,
      enum: ["cleaning","plumbing","electrical","ac_repair","painting"],
      required: true
    },
    title: { type: String, required: true },
    description: { type: String },

    pricingModel: {
      type: String,
      enum: ["FIXED", "INSPECTION", "CONSULTATION"],
      required: true
    },

    price: { type: Number, default: 0 },       // 0 for CONSULTATION
    durationMinutes: { type: Number, required: true },

    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
