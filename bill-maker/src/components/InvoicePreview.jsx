export default function InvoicePreview({ invoiceData }) {
  const { company, invoice, customer, items, bank, terms } = invoiceData;

  const calculateSubtotal = () => items.reduce((acc, item) => acc + (item.qty * item.rate), 0);
  const totalTax = items.reduce((acc, item) => acc + (item.qty * item.rate * (item.gstRate / 100)), 0);
  const grandTotal = calculateSubtotal() + totalTax;

  return (
     <div className="preview-panel" id="invoice-preview">
      <div className="top-banner">GST INVOICE <span className="duplicate">DUPLICATE FOR SUPPLIER</span></div>

      {/* Header Grid */}
      <div className="header-grid">
        <div className="company-info-col">
          <div className="flex-header">
            {company.logo && <img src={company.logo} alt="logo" className="preview-logo" />}
            <div>
              <h1 className="company-title">{company.name}</h1>
              <p>Reg. Office: {company.regOffice}</p>
              <p>MSME Regd. No - {company.msmeReg}</p>
              <p>2nd Office: {company.secondOffice}</p>
              <p>Phone: {company.phone} | Email: {company.email}</p>
              <p>GSTIN: {company.gstin} | State: {company.state}</p>
            </div>
          </div>
        </div>
        <div className="meta-col">
          <div className="meta-row"><strong>Invoice No.</strong><br/>{invoice.number}</div>
          <div className="meta-row"><strong>Due Date</strong><br/>{invoice.dueDate}</div>
        </div>
        <div className="meta-col">
          <div className="meta-row"><strong>Date</strong><br/>{invoice.date}</div>
          <div className="meta-row"><strong>Place of supply</strong><br/>{invoice.placeOfSupply}</div>
        </div>
      </div>

      {/* Bill To */}
      <div className="bill-to-section">
        <div className="label-box">Bill To</div>
        <p><strong>{customer.name}</strong></p>
        <p>{customer.address}</p>
        <p>Contact No.: {customer.contact}</p>
        <p>State: {customer.state}</p>
      </div>

      {/* Main Items Table */}
      <table className="main-table">
        <thead>
          <tr>
            <th>Sl No.</th>
            <th>Description of Goods</th>
            <th>HSN/SAC</th>
            <th>Qty</th>
            <th>Unit</th>
            <th>Taxable Price</th>
            <th>Taxable Amount</th>
            <th>GST</th>
            <th>Total Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => {
            const amount = item.qty * item.rate;
            const gst = amount * (item.gstRate / 100);
            return (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{item.description}</td>
                <td>{item.hsn}</td>
                <td>{item.qty}</td>
                <td>{item.unit}</td>
                <td>₹{item.rate.toFixed(2)}</td>
                <td>₹{amount.toFixed(2)}</td>
                <td>₹{gst.toFixed(2)} ({item.gstRate}%)</td>
                <td>₹{(amount + gst).toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="total-row">
            <td colSpan="6">Total</td>
            <td>₹{calculateSubtotal().toFixed(2)}</td>
            <td>₹{totalTax.toFixed(2)}</td>
            <td>₹{grandTotal.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>

      {/* Tax Analysis Table */}
      <table className="tax-analysis-table">
        <thead>
          <tr>
            <th rowSpan="2">HSN/SAC</th>
            <th rowSpan="2">Taxable Amount</th>
            <th colSpan="2">CGST</th>
            <th colSpan="2">SGST</th>
            <th rowSpan="2">Total Tax Amount</th>
          </tr>
          <tr>
            <th>Rate</th><th>Amount</th>
            <th>Rate</th><th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => {
            const amount = item.qty * item.rate;
            const halfGst = (amount * (item.gstRate / 100)) / 2;
            return (
              <tr key={i}>
                <td>{item.hsn}</td>
                <td>{amount.toFixed(2)}</td>
                <td>{item.gstRate/2}%</td><td>{halfGst.toFixed(2)}</td>
                <td>{item.gstRate/2}%</td><td>{halfGst.toFixed(2)}</td>
                <td>{(halfGst * 2).toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Footer Details */}
      <div className="footer-grid">
        <div className="bank-col">
          <strong>Bank Details</strong>
          <div className="flex">
            {invoiceData.qrCode && <img src={invoiceData.qrCode} className="qr-img" alt="qr"/>}
            <div>
               <p>Bank: {bank.name}</p>
               <p>A/c No: {bank.account}</p>
               <p>IFSC: {bank.ifsc}</p>
               <p>Name: {bank.holder}</p>
            </div>
          </div>
        </div>
        <div className="terms-col">
          <strong>Terms and conditions</strong>
          <ol>{terms.map((t, i) => <li key={i}>{t}</li>)}</ol>
        </div>
        <div className="sign-col">
          <p>For {company.name}</p>
          {invoiceData.signature && <img src={invoiceData.signature} className="sign-img" alt="sign"/>}
          <p><strong>Authorized Signature</strong></p>
        </div>
      </div>
    </div>
  );
}