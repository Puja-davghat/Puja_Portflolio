const express = require('express');
const router = express.Router();
const { submitContactForm } = require('../controllers/contactController');
const { contactLimiter } = require('../middleware/rateLimiter');
const { validate } = require('../middleware/validate');
const { contactSchema } = require('../utils/validators');

router.post('/', contactLimiter, validate(contactSchema), submitContactForm);

module.exports = router;
