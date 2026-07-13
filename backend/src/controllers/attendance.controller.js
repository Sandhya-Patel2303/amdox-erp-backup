const Attendance=require("../models/Attendance");

const markAttendance=async(req,res)=>{

try{

const today=
new Date().toLocaleDateString();

const existing=
await Attendance.findOne({

user:req.user._id,
date:today

});

if(existing){

return res.status(400).json({

message:
"Attendance already marked today"

});

}

const attendance=
await Attendance.create({

user:req.user._id,
date:today,
status:"Present"

});

console.log(
"Attendance saved:",
attendance
);

res.status(201).json(
attendance
);

}

catch(error){

res.status(500).json({

message:error.message

});

}

};



const getAttendance=async(req,res)=>{

try{

const attendance=
await Attendance.find({

user:req.user._id

}).sort({

createdAt:-1

});

res.status(200).json(
attendance
);

}

catch(error){

res.status(500).json({

message:error.message

});

}

};

// Admin - Get attendance of all employees

const getAllAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });
console.log(attendance);
    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Admin - Get attendance by employee

const getAttendanceByEmployee = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      user: req.params.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  markAttendance,
  getAttendance,
  getAllAttendance,
  getAttendanceByEmployee,
};