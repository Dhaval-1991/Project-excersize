const express = require('express');
const {
  getNextInvoiceNumber,
  listInvoices,
  createInvoice,
} = require('../controllers/invoicesController');
const validateCreateInvoice = require('../middleware/validateCreateInvoice');

const router = express.Router();
router.get('/next-number', getNextInvoiceNumber);
router.get('/', listInvoices);
router.post('/', validateCreateInvoice, createInvoice);

module.exports = router;
