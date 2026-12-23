const pool = require('../config/database');

async function getStatus(_req, res) {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    return res.status(500).json({
      message: 'Database connection failed',
      detail: error.message,
    });
  }
}

module.exports = { getStatus };
