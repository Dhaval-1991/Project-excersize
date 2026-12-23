const pool = require('../config/database');

async function listProducts(_req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT Product_ID AS id, Product_Name AS name, Rate AS rate, Unit AS unit FROM product_master ORDER BY Product_Name'
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({
      message: 'Unable to load products',
      detail: error.message,
    });
  }
}

module.exports = { listProducts };
