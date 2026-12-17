const Education = require('../models/Education');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// GET /api/education
const getEducation = async (req, res, next) => {
  try {
    const education = await Education.find().sort({ order: 1 });
    return successResponse(res, education, 'Education records retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/education
const createEducation = async (req, res, next) => {
  try {
    const record = await Education.create(req.body);
    return successResponse(res, record, 'Education record created successfully', 201);
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/education/:id
const updateEducation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const record = await Education.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!record) {
      return errorResponse(res, 'Education record not found', 404);
    }

    return successResponse(res, record, 'Education record updated successfully');
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/education/:id
const deleteEducation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const record = await Education.findByIdAndDelete(id);

    if (!record) {
      return errorResponse(res, 'Education record not found', 404);
    }

    return successResponse(res, null, 'Education record deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation
};
