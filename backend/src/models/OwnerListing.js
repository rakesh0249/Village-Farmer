import mongoose from "mongoose";

const ownerListingSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      enum: ["tractor", "harvesting", "irrigation", "farming-tool"],
      required: true,
      index: true,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    owner: { type: String, trim: true },
    name: { type: String, trim: true },
    phone: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    tractorModel: String,
    tractorNumber: String,
    machine: String,
    model: String,
    equipment: String,
    tool: String,
    experience: { type: String, required: true, trim: true },
    availability: {
      type: String,
      enum: ["Available", "Busy"],
      default: "Available",
    },
  },
  { timestamps: true }
);

export default mongoose.model("OwnerListing", ownerListingSchema);
