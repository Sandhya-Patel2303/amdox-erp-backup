const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    basicSalary: {
      type: Number,
      default: 25000
    },

    bonus: {
      type: Number,
      default: 5000
    },

    deduction: {
      type: Number,
      default: 2000
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Salary", salarySchema);