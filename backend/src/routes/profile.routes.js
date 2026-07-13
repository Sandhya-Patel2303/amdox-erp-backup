const express = require("express");

const router = express.Router();

const {
  protect,
  adminOnly
} = require("../middleware/auth.middleware");
const {
  getProfile,
  updateProfile,
  getAllProfiles
} = require("../controllers/profile.controller");
router.get(
  "/",
  protect,
  getProfile
);

router.put(
  "/",
  protect,
  updateProfile
);
// Admin - View all employee profiles

router.get(
  "/all",
  protect,
  adminOnly,
  getAllProfiles
);

module.exports = router;