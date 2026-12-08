
const crypto = require("crypto");
const mongoose = require("mongoose");
const notificationEmitter = require("../events/notificationEvents");
const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");

// Calculate delivery charge
const calculateCharge = (weightKg, deliveryType) => {
  let charge = 50 + 20 * weightKg;

  if (deliveryType === "express") {
    charge *= 1.5;
  }

  return Math.round(charge);
};

// Generate tracking ID
const generateTrackingId = () => {
  return "SP" + crypto.randomBytes(4).toString("hex").toUpperCase();
};

// Book a new parcel
exports.createParcel = async (req, res, next) => {
  try {
    const {
      hubId,
      weightKg,
      deliveryType,
      description,
    } = req.body;

    if (!mongoose.isValidObjectId(hubId)) {
      return res.status(400).json({
        message: "Invalid hub ID",
      });
    }

    const hub = await Hub.findOne({
      _id: hubId,
      isActive: true,
    });

    if (!hub) {
      return res.status(400).json({
        message: "Selected hub is unavailable",
      });
    }

    const weight = Number(weightKg);
    const charge = calculateCharge(weight, deliveryType);

    const parcel = await Parcel.create({
      trackingId: generateTrackingId(),
      customerId: req.user._id,
      hubId,
      weightKg: weight,
      deliveryType,
      description,
      charge,
      status: "booked",
    });
    notificationEmitter.emit("parcelBooked", parcel);
    res.status(201).json({
      message: "Parcel booked successfully",
      parcel,
    });
  } catch (error) {
    next(error);
  }
};

// Get parcels belonging to logged-in customer
exports.getMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({
      customerId: req.user._id,
    })
      .populate("hubId", "name address")
      .sort({ createdAt: -1 });

    res.json({
      count: parcels.length,
      parcels,
    });
  } catch (error) {
    next(error);
  }
};

// Agent: Get all parcels
exports.getAllParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find()
      .populate("customerId", "name email")
      .populate("hubId", "name address")
      .sort({ createdAt: -1 });

    res.json({
      count: parcels.length,
      parcels,
    });
  } catch (error) {
    next(error);
  }
};

// Customer: Cancel a parcel
exports.cancelParcel = async (req, res, next) => {
  try {
    const parcel = await Parcel.findOne({
      _id: req.params.id,
      customerId: req.user._id,
    });

    if (!parcel) {
      return res.status(404).json({
        message: "Parcel not found",
      });
    }

    if (parcel.status !== "booked") {
      return res.status(400).json({
        message: "Only booked parcels can be cancelled",
      });
    }

    parcel.status = "cancelled";
    await parcel.save();

    res.json({
      message: "Parcel cancelled successfully",
      parcel,
    });
  } catch (error) {
    next(error);
  }
};

// Agent: Update parcel delivery status
exports.updateParcelStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const allowedTransitions = {
      booked: ["in-transit"],
      "in-transit": ["out-for-delivery"],
      "out-for-delivery": ["delivered"],
    };

    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        message: "Parcel not found",
      });
    }

    const nextStatuses = allowedTransitions[parcel.status] || [];

    if (!nextStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status transition from ${parcel.status} to ${status}`,
      });
    }

    parcel.status = status;
    await parcel.save();
    notificationEmitter.emit("parcelStatusUpdated", parcel);
    res.json({
      message: "Parcel status updated successfully",
      parcel,
    });
  } catch (error) {
    next(error);
  }
};
