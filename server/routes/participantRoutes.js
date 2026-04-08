const express = require('express');
const router = express.Router();
const participantController = require('../controllers/participantController');
const { validateRegistration } = require('../middleware/validation');

// POST /api/register - Register a new participant
router.post('/register', validateRegistration, participantController.register);

// GET /api/participants - Get all participants
router.get('/participants', participantController.getAll);

module.exports = router;
