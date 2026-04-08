const ContactModel = require('../models/contactModel');
const { validationResult } = require('express-validator');

const contactController = {
  // POST /api/contact
  async submit(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array().map(e => e.msg)
        });
      }

      const contact = await ContactModel.create(req.body);

      res.status(201).json({
        success: true,
        message: 'Message sent successfully! We\'ll get back to you soon.',
        data: contact
      });
    } catch (error) {
      console.error('Contact submission error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error. Please try again.'
      });
    }
  },

  // GET /api/contacts
  async getAll(req, res) {
    try {
      const contacts = await ContactModel.getAll();
      res.status(200).json({
        success: true,
        data: contacts,
        count: contacts.length
      });
    } catch (error) {
      console.error('Fetch contacts error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error.'
      });
    }
  }
};

module.exports = contactController;
