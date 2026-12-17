const Certificate = require('../models/Certificate');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// GET /api/certificates
const getCertificates = async (req, res, next) => {
  try {
    const { category, featured } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (featured === 'true') {
      filter.featured = true;
    }

    const certificates = await Certificate.find(filter).sort({ order: 1, createdAt: -1 });
    return successResponse(res, certificates, 'Certificates retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// GET /api/certificates/:id
const getCertificateById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const certificate = await Certificate.findById(id);

    if (!certificate) {
      return errorResponse(res, 'Certificate not found', 404);
    }

    return successResponse(res, certificate, 'Certificate retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/certificates
const createCertificate = async (req, res, next) => {
  try {
    const certificate = await Certificate.create(req.body);
    return successResponse(res, certificate, 'Certificate created successfully', 201);
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/certificates/:id
const updateCertificate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const certificate = await Certificate.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!certificate) {
      return errorResponse(res, 'Certificate not found', 404);
    }

    return successResponse(res, certificate, 'Certificate updated successfully');
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/certificates/:id
const deleteCertificate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const certificate = await Certificate.findByIdAndDelete(id);

    if (!certificate) {
      return errorResponse(res, 'Certificate not found', 404);
    }

    return successResponse(res, null, 'Certificate deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCertificates,
  getCertificateById,
  createCertificate,
  updateCertificate,
  deleteCertificate
};
