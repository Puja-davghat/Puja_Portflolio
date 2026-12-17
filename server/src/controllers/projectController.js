const Project = require('../models/Project');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// GET /api/projects
const getProjects = async (req, res, next) => {
  try {
    const { category, featured } = req.query;
    const filter = {};

    if (category && category !== 'all') {
      filter.category = category.toLowerCase();
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    return successResponse(res, projects, 'Projects retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/:slug
const getProjectBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const project = await Project.findOne({ slug: slug.toLowerCase() });

    if (!project) {
      return errorResponse(res, `Project with slug '${slug}' not found`, 404);
    }

    return successResponse(res, project, 'Project retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/projects
const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    return successResponse(res, project, 'Project created successfully', 201);
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/projects/:id
const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!project) {
      return errorResponse(res, 'Project not found', 404);
    }

    return successResponse(res, project, 'Project updated successfully');
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/projects/:id
const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return errorResponse(res, 'Project not found', 404);
    }

    return successResponse(res, null, 'Project deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject
};
