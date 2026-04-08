const { pool } = require('../config/db');

class ContactModel {
  // Create a new contact message
  static async create(data) {
    const { name, email, message } = data;

    const [result] = await pool.query(
      `INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)`,
      [name, email, message]
    );

    return {
      id: result.insertId,
      name,
      email,
      message
    };
  }

  // Get all contact messages
  static async getAll() {
    const [rows] = await pool.query(
      'SELECT * FROM contacts ORDER BY created_at DESC'
    );
    return rows;
  }
}

module.exports = ContactModel;
