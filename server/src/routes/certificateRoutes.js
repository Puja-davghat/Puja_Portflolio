const express = require('express');
const router = express.Router();
const { getCertificates, getCertificateById } = require('../controllers/certificateController');

// Public endpoints
router.get('/', getCertificates);
router.get('/:id', getCertificateById);

module.exports = router;
