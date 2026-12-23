const pool = require('../config/database');

async function getNextInvoiceNumber(_req, res) {
  try {
    const [[row]] = await pool.query(
      'SELECT COALESCE(MAX(Invoice_no), 0) + 1 AS nextNumber FROM invoice_master'
    );
    return res.json({ nextNumber: row.nextNumber });
  } catch (_error) {
    return res.status(500).json({ message: 'Unable to generate invoice number' });
  }
}

async function listInvoices(_req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT Invoice_Id AS id, Invoice_no AS invoiceNo, Invoice_Date AS invoiceDate, CustomerName AS customerName, TotalAmount AS totalAmount FROM invoice_master ORDER BY Invoice_Id DESC LIMIT 20'
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({
      message: 'Unable to load invoices',
      detail: error.message,
    });
  }
}

async function createInvoice(req, res) {
  const { cleanCustomerName, invoiceItems, totalAmount } = req.validatedInvoice;
  let connection;

  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [numberRows] = await connection.query(
      'SELECT COALESCE(MAX(Invoice_no), 0) + 1 AS nextNumber FROM invoice_master FOR UPDATE'
    );
    const invoiceNumber = numberRows[0].nextNumber;

    const [savedInvoice] = await connection.execute(
      `INSERT INTO invoice_master
        (Invoice_no, Invoice_Date, CustomerName, TotalAmount)
       VALUES (?, CURDATE(), ?, ?)`,
      [invoiceNumber, cleanCustomerName, totalAmount]
    );

    for (const item of invoiceItems) {
      const [products] = await connection.execute(
        'SELECT Product_ID FROM product_master WHERE Product_ID = ?',
        [item.productId]
      );

      if (products.length === 0) {
        throw new Error(`Product ${item.productId} does not exist.`);
      }

      await connection.execute(
        `INSERT INTO invoice_detail
          (Invoice_Id, Product_Id, Rate, Unit, Qty, Disc_Percentage, NetAmount, TotalAmount)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          savedInvoice.insertId,
          item.productId,
          item.rate,
          item.unit,
          item.qty,
          item.discount,
          item.netAmount,
          item.totalAmount,
        ]
      );
    }

    await connection.commit();

    return res.status(201).json({
      message: 'Invoice saved successfully.',
      invoiceId: savedInvoice.insertId,
      invoiceNo: invoiceNumber,
      totalAmount,
    });
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    return res.status(500).json({
      message: 'Invoice could not be saved.',
      detail: error.message,
    });
  } finally {
    if (connection) {
      connection.release();
    }
  }
}

module.exports = { getNextInvoiceNumber, listInvoices, createInvoice };
