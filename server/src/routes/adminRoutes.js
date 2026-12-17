const express = require('express');
const router = express.Router();
const { loginAdmin, getAdminProfile } = require('../controllers/adminController');
const { updateProfile } = require('../controllers/profileController');
const { createProject, updateProject, deleteProject } = require('../controllers/projectController');
const { createSkill, updateSkill, deleteSkill } = require('../controllers/skillController');
const { createExperience, updateExperience, deleteExperience } = require('../controllers/experienceController');
const { createEducation, updateEducation, deleteEducation } = require('../controllers/educationController');
const { createCertificate, updateCertificate, deleteCertificate } = require('../controllers/certificateController');
const { createPublication, updatePublication, deletePublication } = require('../controllers/publicationController');
const { getMessages, markMessageAsRead, deleteMessage } = require('../controllers/contactController');
const { requireAdminAuth } = require('../middleware/auth');
const { loginLimiter } = require('../middleware/rateLimiter');
const { validate } = require('../middleware/validate');
const { loginSchema } = require('../utils/validators');

// Public Admin Auth
router.post('/login', loginLimiter, validate(loginSchema), loginAdmin);

// Protected Admin Routes
router.use(requireAdminAuth);

router.get('/me', getAdminProfile);

// Profile
router.put('/profile', updateProfile);

// Projects CRUD
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

// Skills CRUD
router.post('/skills', createSkill);
router.put('/skills/:id', updateSkill);
router.delete('/skills/:id', deleteSkill);

// Experience CRUD
router.post('/experience', createExperience);
router.put('/experience/:id', updateExperience);
router.delete('/experience/:id', deleteExperience);

// Education CRUD
router.post('/education', createEducation);
router.put('/education/:id', updateEducation);
router.delete('/education/:id', deleteEducation);

// Certificates CRUD
router.post('/certificates', createCertificate);
router.put('/certificates/:id', updateCertificate);
router.delete('/certificates/:id', deleteCertificate);

// Publications CRUD
router.post('/publications', createPublication);
router.put('/publications/:id', updatePublication);
router.delete('/publications/:id', deletePublication);

// Messages Management
router.get('/messages', getMessages);
router.patch('/messages/:id/read', markMessageAsRead);
router.delete('/messages/:id', deleteMessage);

module.exports = router;
