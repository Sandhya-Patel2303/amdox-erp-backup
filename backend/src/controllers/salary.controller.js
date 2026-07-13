const Salary = require("../models/Salary");

const getSalary = async (req, res) => {

  try {

    let salary = await Salary.findOne({

      user: req.user._id

    });

    if (!salary) {

      salary = await Salary.create({

        user: req.user._id,

        basicSalary: 25000,

        bonus: 5000,

        deduction: 2000

      });

    }

    const netSalary =
      salary.basicSalary +
      salary.bonus -
      salary.deduction;

    res.status(200).json({

      basicSalary: salary.basicSalary,

      bonus: salary.bonus,

      deduction: salary.deduction,

      netSalary

    });

  }

  catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};

// Admin - Get all salary records

const getAllSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json(salaries);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Admin - Update salary

const updateSalary = async (req, res) => {
  try {
    const { basicSalary, bonus, deduction } = req.body;

    const salary = await Salary.findById(req.params.id);

    if (!salary) {
      return res.status(404).json({
        message: "Salary record not found",
      });
    }

    salary.basicSalary = basicSalary;
    salary.bonus = bonus;
    salary.deduction = deduction;

    await salary.save();

    res.status(200).json(salary);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getSalary,
  getAllSalaries,
  updateSalary
};

