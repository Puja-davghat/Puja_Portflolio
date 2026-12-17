const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// POST /api/admin/login
const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 'Email and password are required', 400);
    }

    const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
    if (!admin) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    // Create JWT
    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return successResponse(
      res,
      {
        token,
        admin: {
          id: admin._id,
          email: admin.email
        }
      },
      'Admin authentication successful'
    );
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/me
const getAdminProfile = async (req, res) => {
  return successResponse(res, req.admin, 'Admin profile verified');
};

module.exports = {
  loginAdmin,
  getAdminProfile
};
