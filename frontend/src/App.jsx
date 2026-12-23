import { useEffect, useMemo, useState } from 'react';
import './styles.css';
import InvoiceForm from './components/InvoiceForm.jsx';
import InvoiceItemsTable from './components/InvoiceItemsTable.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const money = (n) => Number(n || 0).toFixed(2);
const blank = () => ({ productId: '', rate: '', unit: '', qty: '', discount: '0' });

export default function App() {
  const [products, setProducts] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [draft, setDraft] = useState(blank());
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(-1);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [errors, setErrors] = useState({});

  const netAmount = Number(draft.rate || 0) * (1 - Number(draft.discount || 0) / 100);
  const totalAmount = netAmount * Number(draft.qty || 0);
  const grandTotal = useMemo(() => items.reduce((sum, item) => sum + item.totalAmount, 0), [items]);

  useEffect(() => {
    console.log('Invoice items:', items);
  }, [items]);

  useEffect(() => {
    if (!notice) return undefined;
    const timeoutId = window.setTimeout(() => setNotice(null), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [notice]);

  useEffect(() => {
    fetch(`${API}/products`)
      .then((res) => { if (!res.ok) throw new Error('Unable to load products.'); return res.json(); })
      .then(setProducts)
      .catch((err) => setNotice({ type: 'error', text: err.message }));
  }, []);

  function updateDraft(key, value) {
    setErrors((current) => ({ ...current, [key]: '' }));
    if (key === 'productId') {
      const product = products.find((p) => String(p.id) === String(value));
      setDraft((current) => ({ ...current, productId: value, rate: product ? String(product.rate) : '', unit: product?.unit || '' }));
    } else {
      setDraft((current) => ({ ...current, [key]: value }));
    }
  }

  function validateProduct() {
    const nextErrors = {};
    const product = products.find((p) => String(p.id) === String(draft.productId));
    const qty = Number(draft.qty);
    const rate = Number(draft.rate);
    const discount = Number(draft.discount);

    if (!customerName.trim()) nextErrors.customerName = 'Please enter customer name.';
    if (!product) nextErrors.productId = 'Please select a product.';
    if (draft.qty === '' || !Number.isFinite(qty) || qty <= 0) nextErrors.qty = 'Enter a quantity greater than 0.';
    if (draft.discount === '' || !Number.isFinite(discount) || discount < 0 || discount > 100) nextErrors.discount = 'Discount must be between 0 and 100.';
    if (draft.productId && (!Number.isFinite(rate) || rate < 0)) nextErrors.rate = 'Please select a valid product rate.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function addItem() {
    if (!validateProduct()) return;
    const product = products.find((p) => String(p.id) === String(draft.productId));
    const qty = Number(draft.qty);
    const rate = Number(draft.rate);
    const discount = Number(draft.discount || 0);

    const net = Number((rate * (1 - discount / 100)).toFixed(2));
    const row = { productId: product.id, productName: product.name, rate, unit: draft.unit, qty, discount, netAmount: net, totalAmount: Number((net * qty).toFixed(2)) };
    setItems((current) => editing >= 0 ? current.map((item, index) => index === editing ? row : item) : [...current, row]);
    setDraft(blank());
    setEditing(-1);
    setErrors((current) => ({ ...current, productId: '', qty: '', discount: '', rate: '' }));
    setNotice(null);
  }

  function editItem(index) {
    const item = items[index];
    setDraft({ productId: String(item.productId), rate: String(item.rate), unit: item.unit, qty: String(item.qty), discount: String(item.discount) });
    setEditing(index);
  }

  function removeItem(index) {
    setItems((current) => current.filter((_, i) => i !== index));
    if (editing === index) { setDraft(blank()); setEditing(-1); }
  }

  async function submitInvoice() {
    const nextErrors = {};
    if (!customerName.trim()) nextErrors.customerName = 'Please enter customer name.';
    if (!items.length) nextErrors.items = 'Please add at least one product.';
    setErrors((current) => ({ ...current, ...nextErrors }));
    if (Object.keys(nextErrors).length) return;
    setSaving(true);
    setNotice(null);
    try {
      const response = await fetch(`${API}/invoices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerName, items: items.map(({ productId, rate, unit, qty, discount, netAmount, totalAmount }) => ({ productId, rate, unit, qty, discount, netAmount, totalAmount })) })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Unable to save invoice.');
      setNotice({ type: 'success', text: `Invoice Added Successfully.` });
      setCustomerName(''); setDraft(blank()); setItems([]); setEditing(-1); setErrors({});
    } catch (error) {
      setNotice({ type: 'error', text: error.message });
    } finally { setSaving(false); }
  }

  return (
    
      <div className="container py-4 py-md-5">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <section className="card shadow-sm border-0 invoice-card">
              <div className="card-header bg-white border-bottom px-4 py-4">
                <h1 className="h4 mb-0 text-center">Shop Invoice</h1>
              </div>
              <div className="card-body p-3 p-md-4">
                {notice && <div className="toast show app-notice" role="alert" aria-live="assertive" aria-atomic="true">
                  <div className="toast-body">
                    {notice.text}
                    <span><button type="button" className="btn-close" aria-label="Close" onClick={() => setNotice(null)}></button></span>
                  </div>
                </div>}

                <InvoiceForm
                  customerName={customerName}
                  onCustomerNameChange={(value) => {
                    setCustomerName(value);
                    setErrors((current) => ({ ...current, customerName: '' }));
                  }}
                  products={products}
                  draft={draft}
                  errors={errors}
                  onDraftChange={updateDraft}
                  netAmount={netAmount}
                  totalAmount={totalAmount}
                  editing={editing}
                  onAddItem={addItem}
                />

                <InvoiceItemsTable items={items} onEditItem={editItem} onRemoveItem={removeItem} />
                
                <div className="d-flex flex-column flex-sm-row justify-content-end align-items-sm-center gap-3 mt-4">
                  <div className="fs-6">Total Amount: <strong className="text-primary">{money(grandTotal)}</strong></div>
                  <button className="btn btn-success px-4" onClick={submitInvoice} disabled={saving}>{saving ? 'SUBMITTING...' : 'SUBMIT'}</button>
                </div>
              </div>
            </section>
           </div>
        </div>
      </div>
    
  );
}
