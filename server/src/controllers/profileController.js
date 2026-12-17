const Profile = require('../models/Profile');
const Project = require('../models/Project');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// GET /api/profile
const getProfile = async (req, res, next) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      // Return default initial profile if not yet seeded
      profile = await Profile.create({});
    }

    // Dynamic project count from projects collection
    const projectsCount = await Project.countDocuments();
    const profileObj = profile.toObject();
    if (projectsCount > 0) {
      profileObj.stats = {
        ...profileObj.stats,
        projectsCount
      };
    }

    return successResponse(res, profileObj, 'Profile retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/profile (Admin only)
const updateProfile = async (req, res, next) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create(req.body);
    } else {
      profile = await Profile.findByIdAndUpdate(profile._id, req.body, {
        new: true,
        runValidators: true
      });
    }

    return successResponse(res, profile, 'Profile updated successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile
};
