
const mongoose = require("mongoose");

const parcelSchema = new mongoose.Schema(
  {
    trackingId: {
      type: String,
      required: true,
      unique: true,
    },

    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    hubId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hub",
      required: true,
    },

    weightKg: {
      type: Number,
      required: true,
      min: 0.1,
    },

    deliveryType: {
      type: String,
      enum: ["standard", "express"],
      required: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 300,
    },

    charge: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "booked",
        "in-transit",
        "out-for-delivery",
        "delivered",
        "cancelled",
      ],
      default: "booked",
    },
  },
  {
    timestamps: true,
    collection: "Parcel",
  }
);


parcelSchema.index({ customerId: 1, createdAt: -1 });

module.exports = mongoose.model("Parcel", parcelSchema);
