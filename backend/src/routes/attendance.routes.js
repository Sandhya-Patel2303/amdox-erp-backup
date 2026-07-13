const express=require("express");

const router=express.Router();

const {
  markAttendance,
  getAttendance,
  getAllAttendance,
  getAttendanceByEmployee,
} = require("../controllers/attendance.controller");

const {
  protect,
  adminOnly,
} = require("../middleware/auth.middleware");

router.post(
"/mark",
protect,
markAttendance
);

router.get(
"/",
protect,
getAttendance
);

// Admin - View all attendance
router.get(
  "/all",
  protect,
  adminOnly,
  getAllAttendance
);

// Admin - View attendance of a specific employee
router.get(
  "/employee/:userId",
  protect,
  adminOnly,
  getAttendanceByEmployee
);

module.exports=router;