const Experience = require('../models/Experience');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// GET /api/experience
const getExperience = async (req, res, next) => {
  try {
    const experiences = await Experience.find().sort({ order: 1 });
    return successResponse(res, experiences, 'Experience records retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/experience
const createExperience = async (req, res, next) => {
  try {
    const experience = await Experience.create(req.body);
    return successResponse(res, experience, 'Experience created successfully', 201);
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/experience/:id
const updateExperience = async (req, res, next) => {
  try {
    const { id } = req.params;
    const experience = await Experience.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!experience) {
      return errorResponse(res, 'Experience record not found', 404);
    }

    return successResponse(res, experience, 'Experience updated successfully');
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/experience/:id
const deleteExperience = async (req, res, next) => {
  try {
    const { id } = req.params;
    const experience = await Experience.findByIdAndDelete(id);

    if (!experience) {
      return errorResponse(res, 'Experience record not found', 404);
    }

    return successResponse(res, null, 'Experience deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience
};
