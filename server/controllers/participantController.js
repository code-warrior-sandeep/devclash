const ParticipantModel = require('../models/participantModel');
const { validationResult } = require('express-validator');

const participantController = {
  // POST /api/register
  async register(req, res) {
    try {
      // Check validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array().map(e => e.msg)
        });
      }

      const participant = await ParticipantModel.create(req.body);

      res.status(201).json({
        success: true,
        message: 'Registration successful!',
        data: participant
      });
    } catch (error) {
      // Handle duplicate email
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          message: 'This email is already registered.'
        });
      }
      console.error('Registration error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error. Please try again.'
      });
    }
  },

  // GET /api/participants
  async getAll(req, res) {
    try {
      const participants = await ParticipantModel.getAll();
      res.status(200).json({
        success: true,
        data: participants,
        count: participants.length
      });
    } catch (error) {
      console.error('Fetch participants error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error.'
      });
    }
  }
};

module.exports = participantController;
