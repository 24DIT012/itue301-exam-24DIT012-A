
const Hub = require("../models/Hub");
const NodeCache = require("node-cache");

// Cache expires after 60 seconds
const cache = new NodeCache({ stdTTL: 60 });

// Get all hubs
exports.getHubs = async (req, res, next) => {
  try {
    const cachedHubs = cache.get("hubs");

    if (cachedHubs) {
      res.set("X-Cache", "HIT");

      return res.json({
        message: "Hubs fetched from cache",
        hubs: cachedHubs,
      });
    }

    const hubs = await Hub.find();

    cache.set("hubs", hubs);

    res.set("X-Cache", "MISS");

    res.json({
      message: "Hubs fetched from database",
      hubs,
    });
  } catch (error) {
    next(error);
  }
};

// Toggle hub active/inactive status
exports.toggleHub = async (req, res, next) => {
  try {
    const hub = await Hub.findById(req.params.id);

    if (!hub) {
      return res.status(404).json({
        message: "Hub not found",
      });
    }

    hub.isActive = !hub.isActive;

    await hub.save();

    // Clear old cached hub data
    cache.del("hubs");

    res.json({
      message: "Hub status updated successfully",
      hub,
    });
  } catch (error) {
    next(error);
  }
};
