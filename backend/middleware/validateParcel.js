
module.exports = (req, res, next) => {
  const {
    hubId,
    weightKg,
    deliveryType,
    description,
  } = req.body;

  if (!hubId || !weightKg || !deliveryType) {
    return res.status(400).json({
      message: "Hub, weight and delivery type are required",
    });
  }

  if (!Number.isFinite(Number(weightKg)) || Number(weightKg) < 0.1) {
    return res.status(400).json({
      message: "Weight must be at least 0.1 kg",
    });
  }

  if (!["standard", "express"].includes(deliveryType)) {
    return res.status(400).json({
      message: "Invalid delivery type",
    });
  }

  if (description && description.length > 300) {
    return res.status(400).json({
      message: "Description cannot exceed 300 characters",
    });
  }

  next();
};
