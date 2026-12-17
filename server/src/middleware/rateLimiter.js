const rateLimit = require('express-rate-limit');
const { errorResponse } = require('../utils/apiResponse');

// General API Rate Limiter: 120 requests per 15 minutes
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return errorResponse(res, 'Too many requests from this IP, please try again later.', 429);
  }
});

// Contact Form Rate Limiter: 5 messages per IP per hour
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return errorResponse(res, 'Too many contact messages submitted. Please try again after an hour.', 429);
  }
});

// Admin Login Rate Limiter: 5 attempts per 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return errorResponse(res, 'Too many login attempts. Please try again after 15 minutes.', 429);
  }
});

module.exports = {
  generalLimiter,
  contactLimiter,
  loginLimiter
};
