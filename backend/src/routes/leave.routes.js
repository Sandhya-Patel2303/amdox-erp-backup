const express=require("express");

const router=express.Router();

const {
  protect,
  adminOnly,
} = require("../middleware/auth.middleware");

const {
  createLeave,
  getLeaves,
  getAllLeaves,
  updateLeaveStatus,
} = require("../controllers/leave.controller");

router.post(
"/",
protect,
createLeave
);

router.get(
"/",
protect,
getLeaves
);

// Admin - Get all leave requests
router.get(
  "/all",
  protect,
  adminOnly,
  getAllLeaves
);

// Admin - Approve / Reject leave
router.put(
  "/:id",
  protect,
  adminOnly,
  updateLeaveStatus
);

module.exports=router;