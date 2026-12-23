function validateCreateInvoice(req, res, next) {
  const body = req.body;
  const errors = [];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({
      message: 'Request body must be a JSON object.',
      errors: ['Expected an object containing customerName and items.'],
    });
  }

  const customerName = typeof body.customerName === 'string'
    ? body.customerName.trim()
    : '';

  if (!customerName) {
    errors.push('customerName is required and must be a non-empty string.');
  }

  if (!Array.isArray(body.items) || body.items.length === 0) {
    errors.push('items must be a non-empty array.');
  }

  const items = Array.isArray(body.items) ? body.items : [];
  const normalizedItems = items.map((item, index) => {
    const prefix = `items[${index}]`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      errors.push(`${prefix} must be an object.`);
      return null;
    }

    const numericFields = ['productId', 'rate', 'qty', 'discount', 'netAmount', 'totalAmount'];
    const values = {};

    for (const field of numericFields) {
      const rawValue = item[field];
      const isNumericInput = typeof rawValue === 'number' ||
        (typeof rawValue === 'string' && rawValue.trim() !== '');
      const value = typeof rawValue === 'string' ? Number(rawValue) : rawValue;
      if (!isNumericInput || !Number.isFinite(value)) {
        errors.push(`${prefix}.${field} must be a valid number.`);
      } else {
        values[field] = Number(value);
      }
    }

    const unit = typeof item.unit === 'string' ? item.unit.trim() : '';
    if (!unit) errors.push(`${prefix}.unit is required and must be a non-empty string.`);

    if (values.productId !== undefined && (!Number.isInteger(values.productId) || values.productId <= 0)) {
      errors.push(`${prefix}.productId must be a positive integer.`);
    }
    if (values.rate !== undefined && values.rate < 0) errors.push(`${prefix}.rate cannot be negative.`);
    if (values.qty !== undefined && values.qty <= 0) errors.push(`${prefix}.qty must be greater than 0.`);
    if (values.discount !== undefined && (values.discount < 0 || values.discount > 100)) {
      errors.push(`${prefix}.discount must be between 0 and 100.`);
    }
    if (values.netAmount !== undefined && values.netAmount < 0) {
      errors.push(`${prefix}.netAmount cannot be negative.`);
    }
    if (values.totalAmount !== undefined && values.totalAmount < 0) {
      errors.push(`${prefix}.totalAmount cannot be negative.`);
    }

    return { ...values, unit };
  });

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Request validation failed.',
      errors,
    });
  }

  req.validatedInvoice = {
    cleanCustomerName: customerName,
    invoiceItems: normalizedItems,
    totalAmount: Number(normalizedItems
      .reduce((sum, item) => sum + item.totalAmount, 0)
      .toFixed(2)),
  };

  return next();
}

module.exports = validateCreateInvoice;
