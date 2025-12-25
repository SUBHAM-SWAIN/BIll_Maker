import InputField from "./InputField";

export default function InvoiceForm({ invoiceData, setInvoiceData }) {
  
  const handleChange = (e, section, field) => {
    setInvoiceData({
      ...invoiceData,
      [section]: { ...invoiceData[section], [field]: e.target.value },
    });
  };

  const handleItemChange = (e, index) => {
    const items = [...invoiceData.items];
    const { name, value } = e.target;
    items[index][name] = name === "qty" || name === "rate" || name === "gstRate" ? parseFloat(value) || 0 : value;
    setInvoiceData({ ...invoiceData, items });
  };

  const addItem = () => {
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { description: "", hsn: "", qty: 1, unit: "PCS", rate: 0, gstRate: 18 }],
    });
  };

  const removeItem = (index) => {
    const items = invoiceData.items.filter((_, i) => i !== index);
    setInvoiceData({ ...invoiceData, items });
  };

  const handleTermChange = (e, index) => {
    const newTerms = [...invoiceData.terms];
    newTerms[index] = e.target.value;
    setInvoiceData({ ...invoiceData, terms: newTerms });
  };

  const addTerm = () => {
    setInvoiceData({ ...invoiceData, terms: [...invoiceData.terms, ""] });
  };

  const removeTerm = (index) => {
    const terms = invoiceData.terms.filter((_, i) => i !== index);
    setInvoiceData({ ...invoiceData, terms });
  };

  const handleFileChange = (e, fieldPath) => {
    if (e.target.files[0]) {
      const fileUrl = URL.createObjectURL(e.target.files[0]);
      const path = fieldPath.split(".");
      if (path.length > 1) {
        setInvoiceData({
          ...invoiceData,
          [path[0]]: { ...invoiceData[path[0]], [path[1]]: fileUrl },
        });
      } else {
        setInvoiceData({ ...invoiceData, [fieldPath]: fileUrl });
      }
    }
  };

  return (
    <div className="form-panel">
      <header className="form-header">
        <h1>Invoice Editor</h1>
        <p>Fill in the details to update the preview in real-time.</p>
      </header>

      {/* 1. Company Details */}
      <section className="form-section">
        <h3>🏢 Company Details</h3>
        <div className="grid-2">
          <InputField label="Company Name" placeholder="e.g. Acme Corp" value={invoiceData.company.name} onChange={(e) => handleChange(e, "company", "name")} />
          <InputField label="GSTIN" placeholder="22AAAAA0000A1Z5" value={invoiceData.company.gstin} onChange={(e) => handleChange(e, "company", "gstin")} />
          <InputField label="Registered Office" placeholder="Full address..." value={invoiceData.company.regOffice} onChange={(e) => handleChange(e, "company", "regOffice")} />
          <InputField label="Branch Office" placeholder="Secondary address..." value={invoiceData.company.secondOffice} onChange={(e) => handleChange(e, "company", "secondOffice")} />
          <InputField label="Phone Number" placeholder="+91 ..." value={invoiceData.company.phone} onChange={(e) => handleChange(e, "company", "phone")} />
          <InputField label="Email Address" placeholder="contact@company.com" value={invoiceData.company.email} onChange={(e) => handleChange(e, "company", "email")} />
          <InputField label="State" placeholder="e.g. Maharashtra" value={invoiceData.company.state} onChange={(e) => handleChange(e, "company", "state")} />
          <InputField label="MSME Reg No" placeholder="UDYAM-XX-00..." value={invoiceData.company.msmeReg} onChange={(e) => handleChange(e, "company", "msmeReg")} />
        </div>
      </section>

      {/* 2. Invoice Info */}
      <section className="form-section">
        <h3>📄 Invoice Info</h3>
        <div className="grid-2">
          <InputField label="Invoice No" placeholder="INV-2024-001" value={invoiceData.invoice.number} onChange={(e) => handleChange(e, "invoice", "number")} />
          <InputField label="Place of Supply" placeholder="State name" value={invoiceData.invoice.placeOfSupply} onChange={(e) => handleChange(e, "invoice", "placeOfSupply")} />
          <InputField type="date" label="Issue Date" value={invoiceData.invoice.date} onChange={(e) => handleChange(e, "invoice", "date")} />
          <InputField type="date" label="Due Date" value={invoiceData.invoice.dueDate} onChange={(e) => handleChange(e, "invoice", "dueDate")} />
        </div>
      </section>

      {/* 3. Customer Details */}
      <section className="form-section">
        <h3>👤 Customer Details</h3>
        <div className="grid-2">
          <InputField label="Client Name" placeholder="Name of business/person" value={invoiceData.customer.name} onChange={(e) => handleChange(e, "customer", "name")} />
          <InputField label="State" placeholder="Customer state" value={invoiceData.customer.state} onChange={(e) => handleChange(e, "customer", "state")} />
          <div className="full-width">
            <InputField label="Billing Address" placeholder="Full client address..." value={invoiceData.customer.address} onChange={(e) => handleChange(e, "customer", "address")} />
          </div>
          <InputField label="Contact Info" placeholder="Phone or Email" value={invoiceData.customer.contact} onChange={(e) => handleChange(e, "customer", "contact")} />
        </div>
      </section>

      {/* 4. Line Items */}
      <section className="form-section">
        <h3>📦 Line Items</h3>
        {invoiceData.items.map((item, index) => (
          <div key={index} className="item-card">
            <div className="item-header">
              <span>Item #{index + 1}</span>
              {invoiceData.items.length > 1 && (
                <button className="remove-link" onClick={() => removeItem(index)}>Delete</button>
              )}
            </div>
            <input name="description" className="full-input" placeholder="Description of Goods/Services" value={item.description} onChange={(e) => handleItemChange(e, index)} />
            <div className="item-grid">
              <input name="hsn" placeholder="HSN/SAC" value={item.hsn} onChange={(e) => handleItemChange(e, index)} />
              <input name="qty" type="number" placeholder="Qty" value={item.qty} onChange={(e) => handleItemChange(e, index)} />
              <input name="unit" placeholder="Unit" value={item.unit} onChange={(e) => handleItemChange(e, index)} />
              <input name="rate" type="number" placeholder="Rate" value={item.rate} onChange={(e) => handleItemChange(e, index)} />
              <input name="gstRate" type="number" placeholder="GST %" value={item.gstRate} onChange={(e) => handleItemChange(e, index)} />
            </div>
          </div>
        ))}
        <button onClick={addItem} type="button" className="add-btn-outline">+ Add New Row</button>
      </section>

      {/* 5. Bank & Payment */}
      <section className="form-section">
        <h3>🏦 Bank Details</h3>
        <div className="grid-2">
          <InputField label="Bank Name" placeholder="State Bank of India" value={invoiceData.bank.name} onChange={(e) => handleChange(e, "bank", "name")} />
          <InputField label="Account Holder" placeholder="Company Account Name" value={invoiceData.bank.holder} onChange={(e) => handleChange(e, "bank", "holder")} />
          <InputField label="Account No" placeholder="000012345678" value={invoiceData.bank.account} onChange={(e) => handleChange(e, "bank", "account")} />
          <InputField label="IFSC Code" placeholder="SBIN0001234" value={invoiceData.bank.ifsc} onChange={(e) => handleChange(e, "bank", "ifsc")} />
        </div>
      </section>

      {/* 6. Terms & Assets */}
      <section className="form-section">
        <h3>📝 Additional Info</h3>
        <label className="section-label">Terms & Conditions</label>
        {invoiceData.terms.map((term, index) => (
          <div key={index} style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
            <input placeholder={`Term ${index + 1}`} value={term} onChange={(e) => handleTermChange(e, index)} style={{ flex: 1 }} />
            <button className="remove-btn-small" onClick={() => removeTerm(index)}>✕</button>
          </div>
        ))}
        <button onClick={addTerm} type="button" className="add-link">+ Add Term</button>
        
        <hr className="divider" />
        
        <div className="upload-grid">
          <div className="file-input">
            <label>Logo</label>
            <input type="file" onChange={(e) => handleFileChange(e, "company.logo")} />
          </div>
          <div className="file-input">
            <label>QR Code</label>
            <input type="file" onChange={(e) => handleFileChange(e, "qrCode")} />
          </div>
          <div className="file-input">
            <label>Signature</label>
            <input type="file" onChange={(e) => handleFileChange(e, "signature")} />
          </div>
        </div>
      </section>
    </div>
  );
}