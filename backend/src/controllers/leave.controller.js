const Leave=require("../models/Leave");

const createLeave=async(req,res)=>{

try{
console.log("USER:", req.user);
console.log("BODY:", req.body);
console.log("MODEL:", Leave);
const leave=
await Leave.create({

user:req.user._id,

leaveType:req.body.leaveType,

fromDate:req.body.fromDate,

toDate:req.body.toDate,

reason:req.body.reason,

status:"Pending"

});

res.status(201).json(
leave
);

}

catch(error){

console.error("LEAVE ERROR:", error);

res.status(500).json({
message:error.message
});

}

};



const getLeaves=async(req,res)=>{

try{

const leaves=
await Leave.find({

user:req.user._id

}).sort({

createdAt:-1

});

res.status(200).json(
leaves
);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};

// Get all leave requests (Admin)

const getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json(leaves);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Approve / Reject Leave (Admin)

const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({
        message: "Leave request not found",
      });
    }

    leave.status = status;

    await leave.save();

    res.status(200).json(leave);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createLeave,
  getLeaves,
  getAllLeaves,
  updateLeaveStatus,
};