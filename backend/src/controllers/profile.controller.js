const Profile = require("../models/Profile");

const getProfile = async (req, res) => {

  try {

    let profile = await Profile.findOne({
      user: req.user._id
    });

    if (!profile) {

      profile = await Profile.create({

        user: req.user._id,

        name: req.user.name,

        email: req.user.email,

        phone: "",

        department: "",

        designation: ""

      });

    }

    res.status(200).json(profile);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const updateProfile = async (req, res) => {

  try {

    const profile = await Profile.findOneAndUpdate(

      {
        user: req.user._id
      },

      req.body,

      {
        new: true,
        upsert: true
      }

    );

    res.status(200).json(profile);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// Admin - Get all employee profiles

const getAllProfiles = async (req, res) => {

  try {

    const profiles = await Profile.find()
      .populate("user", "name email role")
      .sort({
        createdAt: -1
      });

    res.status(200).json(profiles);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {

  getProfile,

  updateProfile,

  getAllProfiles

};