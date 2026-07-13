const express = require("express");

const router = express.Router();

const {
  protect,
  adminOnly
} = require("../middleware/auth.middleware");
const {
  getSalary,
  getAllSalaries,
  updateSalary
} = require("../controllers/salary.controller");

router.get(
  "/",
  protect,
  getSalary
);
// Admin - View all salary records
router.get(
  "/all",
  protect,
  adminOnly,
  getAllSalaries
);

// Admin - Update salary
router.put(
  "/:id",
  protect,
  adminOnly,
  updateSalary
);
module.exports = router;