import mongoose from "mongoose";

const providerProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    businessName : {type: String, required: true},
    contactNo : {type: String, required: true},
    categories: [{ type: String, enum: ["cleaning","plumbing","electrical","ac_repair","painting", "moving"], required: true }],
    serviceArea: {
      city: { type: String, required: true },
      areas: [{ type: String, required: true }]
    },
    experienceYears: { type: Number, default: 0 },
    ratingAverage: { type: Number, default: 0 },
    totalJobs: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("ProviderProfile", providerProfileSchema);
