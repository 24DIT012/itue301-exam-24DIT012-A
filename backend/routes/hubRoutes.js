
const express = require("express");

const router = express.Router();

const {
  getHubs,
  toggleHub,
} = require("../controllers/hubController");

const {
  authGuard,
  authorize,
} = require("../middleware/authMiddleware");

// Publicly accessible hub list
router.get("/", getHubs);

// Only agents and admins can toggle hub status
router.patch(
  "/:id/toggle",
  authGuard,
  authorize("agent", "admin"),
  toggleHub
);

module.exports = router;
