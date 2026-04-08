const { pool } = require('../config/db');

class ParticipantModel {
  // Generate unique registration number: DEV2026XXXX
  static async generateRegNumber() {
    const [rows] = await pool.query(
      'SELECT COUNT(*) as count FROM participants'
    );
    const count = rows[0].count + 1;
    const padded = String(count).padStart(4, '0');
    return `DEV2026${padded}`;
  }

  // Create a new participant
  static async create(data) {
    const registrationNumber = await this.generateRegNumber();
    const { name, email, phone, course, topic, team_member } = data;

    const [result] = await pool.query(
      `INSERT INTO participants (name, email, phone, course, topic, team_member, registration_number)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, course, topic || null, team_member || null, registrationNumber]
    );

    return {
      id: result.insertId,
      name,
      email,
      phone,
      course,
      topic,
      team_member,
      registration_number: registrationNumber
    };
  }

  // Get all participants
  static async getAll() {
    const [rows] = await pool.query(
      'SELECT * FROM participants ORDER BY created_at DESC'
    );
    return rows;
  }

  // Get participant by registration number
  static async getByRegNumber(regNumber) {
    const [rows] = await pool.query(
      'SELECT * FROM participants WHERE registration_number = ?',
      [regNumber]
    );
    return rows[0] || null;
  }
}

module.exports = ParticipantModel;
