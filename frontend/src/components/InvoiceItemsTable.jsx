const money = (value) => Number(value || 0).toFixed(2);

export default function InvoiceItemsTable({ items, onEditItem, onRemoveItem }) {
  return (
    <div className="table-responsive invoice-items-responsive">
      <table className="table table-bordered table-hover align-middle mb-0 invoice-items-table">
        <thead className="table-light"><tr><th>Product</th><th>Rate</th><th>Unit</th><th>Qty</th><th>Discount</th><th>Net Amount</th><th>Total Amount</th><th>Action</th></tr></thead>
        <tbody>
          {items.length === 0 ? <tr className="invoice-norecord-row"><td colSpan="8" className="justify-center text-center text-secondary py-4">No Product</td></tr> : items.map((item, index) => (
            <tr key={`${item.productId}-${index}`} className="invoice-item-row">
              <td data-label="Product" className="invoice-item-product">{item.productName}</td>
              <td data-label="Rate">{money(item.rate)}</td>
              <td data-label="Unit">{item.unit}</td>
              <td data-label="Qty">{item.qty}</td>
              <td data-label="Discount">{item.discount}</td>
              <td data-label="Net Amount">{money(item.netAmount)}</td>
              <td data-label="Total Amount">{money(item.totalAmount)}</td>
              <td data-label="Action" className="invoice-item-actions">
                 <button className="btn d-inline-flex px-1 btn-sm btn-outline-primary me-1" onClick={() => onEditItem(index)}>
                  <span className="material-symbols-outlined">
                    edit
                  </span>
                  
                </button>
                <button className="btn d-inline-flex px-1 btn-sm btn-outline-danger" onClick={() => onRemoveItem(index)}>
                  <span className="material-symbols-outlined">
                    delete
                  </span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
