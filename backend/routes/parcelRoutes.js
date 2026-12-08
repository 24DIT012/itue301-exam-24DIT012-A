
const express = require("express");

const router = express.Router();

const {
  createParcel,
  getMyParcels,
  getAllParcels,
  cancelParcel,
  updateParcelStatus,
} = require("../controllers/parcelController");

const {
  authGuard,
  authorize,
} = require("../middleware/authMiddleware");

const validateParcel = require("../middleware/validateParcel");

// Customer: Book parcel
router.post(
  "/",
  authGuard,
  authorize("customer"),
  validateParcel,
  createParcel
);

// Customer: View own parcels
router.get(
  "/my",
  authGuard,
  authorize("customer"),
  getMyParcels
);

// Agent: View all parcels
router.get(
  "/",
  authGuard,
  authorize("agent", "admin"),
  getAllParcels
);

// Customer: Cancel own parcel
router.patch(
  "/:id/cancel",
  authGuard,
  authorize("customer"),
  cancelParcel
);

// Agent: Update delivery status
router.patch(
  "/:id/status",
  authGuard,
  authorize("agent", "admin"),
  updateParcelStatus
);

module.exports = router;
