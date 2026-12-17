const Publication = require('../models/Publication');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// GET /api/publications
const getPublications = async (req, res, next) => {
  try {
    const publications = await Publication.find().sort({ order: 1, createdAt: -1 });
    return successResponse(res, publications, 'Research publications retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// GET /api/publications/:id
const getPublicationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const publication = await Publication.findById(id);

    if (!publication) {
      return errorResponse(res, 'Publication not found', 404);
    }

    return successResponse(res, publication, 'Publication retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/publications
const createPublication = async (req, res, next) => {
  try {
    const publication = await Publication.create(req.body);
    return successResponse(res, publication, 'Publication created successfully', 201);
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/publications/:id
const updatePublication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const publication = await Publication.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!publication) {
      return errorResponse(res, 'Publication not found', 404);
    }

    return successResponse(res, publication, 'Publication updated successfully');
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/publications/:id
const deletePublication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const publication = await Publication.findByIdAndDelete(id);

    if (!publication) {
      return errorResponse(res, 'Publication not found', 404);
    }

    return successResponse(res, null, 'Publication deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublications,
  getPublicationById,
  createPublication,
  updatePublication,
  deletePublication
};
