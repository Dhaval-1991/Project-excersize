const express = require('express');
const cors = require('cors');
const statusRoutes = require('./routes/statusRoutes');
const productsRoutes = require('./routes/productsRoutes');
const invoicesRoutes = require('./routes/invoicesRoutes');

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Shop data API is working!');
});

app.use('/api/status', statusRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/invoices', invoicesRoutes);

module.exports = app;
