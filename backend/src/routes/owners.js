import express from "express";
import mongoose from "mongoose";
import OwnerListing from "../models/OwnerListing.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
const validCategories = new Set(["tractor", "harvesting", "irrigation", "farming-tool"]);

router.get("/:category", async (req, res) => {
  try {
    const { category } = req.params;
    if (!validCategories.has(category)) {
      return res.status(400).json({ message: "Invalid owner category" });
    }

    const listings = await OwnerListing.find({ category }).sort({ createdAt: -1 });
    res.json({ listings });
  } catch (error) {
    res.status(500).json({ message: "Could not load owner listings", error: error.message });
  }
});

router.get("/:category/:id", async (req, res) => {
  try {
    const { category, id } = req.params;
    if (!validCategories.has(category) || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid listing" });
    }

    const listing = await OwnerListing.findOne({ _id: id, category });
    if (!listing) return res.status(404).json({ message: "Listing not found" });
    res.json({ listing });
  } catch (error) {
    res.status(500).json({ message: "Could not load listing", error: error.message });
  }
});

router.post("/:category", protect, async (req, res) => {
  try {
    const { category } = req.params;
    if (!validCategories.has(category)) {
      return res.status(400).json({ message: "Invalid owner category" });
    }

    const listing = await OwnerListing.create({
      ...req.body,
      category,
      ownerId: req.user._id,
      phone: req.body.phone || req.user.phone,
      name: req.body.name || req.body.owner,
      owner: req.body.owner || req.body.name,
    });

    res.status(201).json({ message: "Owner listing created", listing });
  } catch (error) {
    res.status(400).json({ message: "Could not create listing", error: error.message });
  }
});

router.put("/:category/:id", protect, async (req, res) => {
  try {
    const { category, id } = req.params;
    if (!validCategories.has(category) || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid listing" });
    }

    const listing = await OwnerListing.findOne({ _id: id, category });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    if (listing.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can edit only your own listing" });
    }

    const allowed = [
      "owner", "name", "phone", "location", "tractorModel", "tractorNumber",
      "machine", "model", "equipment", "tool", "experience", "availability"
    ];
    for (const key of allowed) {
      if (req.body[key] !== undefined) listing[key] = req.body[key];
    }

    await listing.save();
    res.json({ message: "Listing updated", listing });
  } catch (error) {
    res.status(400).json({ message: "Could not update listing", error: error.message });
  }
});

router.delete("/:category/:id", protect, async (req, res) => {
  try {
    const { category, id } = req.params;
    if (!validCategories.has(category) || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid listing" });
    }

    const listing = await OwnerListing.findOne({ _id: id, category });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    if (listing.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can delete only your own listing" });
    }

    await listing.deleteOne();
    res.json({ message: "Listing deleted" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete listing", error: error.message });
  }
});

export default router;
