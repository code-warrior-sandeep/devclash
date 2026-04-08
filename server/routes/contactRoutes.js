const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { validateContact } = require('../middleware/validation');

// POST /api/contact - Submit a contact message
router.post('/contact', validateContact, contactController.submit);

// GET /api/contacts - Get all contact messages
router.get('/contacts', contactController.getAll);

module.exports = router;
