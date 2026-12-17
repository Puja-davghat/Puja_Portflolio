const Skill = require('../models/Skill');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// GET /api/skills
const getSkills = async (req, res, next) => {
  try {
    const skills = await Skill.find().sort({ order: 1 });

    // Also provide grouped structure for client convenience
    const grouped = skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    }, {});

    return successResponse(res, { list: skills, grouped }, 'Skills retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/skills
const createSkill = async (req, res, next) => {
  try {
    const skill = await Skill.create(req.body);
    return successResponse(res, skill, 'Skill created successfully', 201);
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/skills/:id
const updateSkill = async (req, res, next) => {
  try {
    const { id } = req.params;
    const skill = await Skill.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!skill) {
      return errorResponse(res, 'Skill not found', 404);
    }

    return successResponse(res, skill, 'Skill updated successfully');
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/skills/:id
const deleteSkill = async (req, res, next) => {
  try {
    const { id } = req.params;
    const skill = await Skill.findByIdAndDelete(id);

    if (!skill) {
      return errorResponse(res, 'Skill not found', 404);
    }

    return successResponse(res, null, 'Skill deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill
};
