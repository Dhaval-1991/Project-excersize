export default function InvoiceForm({
  customerName,
  onCustomerNameChange,
  products,
  draft,
  errors,
  onDraftChange,
  netAmount,
  totalAmount,
  editing,
  onAddItem,
}) {
  const money = (value) => Number(value || 0).toFixed(2);

  return (
    <div className="invoice-fields">
      <div className="mb-3">
        <label className="form-label" htmlFor="customerName">Customer Name</label>
        <input id="customerName" className={`form-control ${errors.customerName ? 'is-invalid' : ''}`} value={customerName} onChange={(event) => onCustomerNameChange(event.target.value)} placeholder="Enter customer name" />
        {errors.customerName && <div className="invalid-feedback">{errors.customerName}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="productId">Product</label>
        <select id="productId" className={`form-select ${errors.productId ? 'is-invalid' : ''}`} value={draft.productId} onChange={(event) => onDraftChange('productId', event.target.value)}>
          <option value="">Select product</option>{products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
        </select>
        {errors.productId && <div className="invalid-feedback">{errors.productId}</div>}
      </div>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="rate">Rate</label>
          <input id="rate" className={`form-control bg-light ${errors.rate ? 'is-invalid' : ''}`} value={draft.rate} readOnly />
          {errors.rate && <div className="invalid-feedback">{errors.rate}</div>}
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="unit">Unit</label>
          <input id="unit" className="form-control bg-light" value={draft.unit} readOnly />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="qty">Quantity</label>
          <input id="qty" className={`form-control ${errors.qty ? 'is-invalid' : ''}`} type="number" min="0" step="any" value={draft.qty} onChange={(event) => onDraftChange('qty', event.target.value)} placeholder="Enter quantity" />
          {errors.qty && <div className="invalid-feedback">{errors.qty}</div>}
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="discount">Discount (%)</label>
          <input id="discount" className={`form-control ${errors.discount ? 'is-invalid' : ''}`} type="number" min="0" max="100" step="any" value={draft.discount} onChange={(event) => onDraftChange('discount', event.target.value)} placeholder="Enter discount percentage" />
          {errors.discount && <div className="invalid-feedback">{errors.discount}</div>}
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="netAmount">Net Amount</label>
          <input id="netAmount" className="form-control bg-light" value={draft.rate ? money(netAmount) : ''} readOnly />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="totalAmount">Total Amount</label>
          <input id="totalAmount" className="form-control bg-light" value={draft.rate && draft.qty ? money(totalAmount) : ''} readOnly />
        </div>
      </div>
      <div className="d-flex pt-2">
        <button className="btn btn-primary fw-medium" onClick={onAddItem}>{editing >= 0 ? 'UPDATE PRODUCT' : ' ADD PRODUCT'}</button>
      </div>
      {errors.items && <div className="text-danger small mt-2" role="alert">{errors.items}</div>}
    </div>
  );
}
