import { useState } from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview";
import html2pdf from "html2pdf.js";
import "./App.css";

export default function App() {
  const [invoiceData, setInvoiceData] = useState({
    company: {
      name: "",
      regOffice: "",
      msmeReg: "",
      secondOffice: "",
      phone: "",
      email: "",
      gstin: "",
      state: "",
      logo: null,
    },
    invoice: {
      number: "",
      date: "",
      dueDate: "",
      placeOfSupply: "",
    },
    customer: {
      name: "",
      address: "",
      contact: "",
      state: "",
    },
    items: [
      { description: "", hsn: "", qty: 1, unit: "PCS", rate: 0, gstRate: 18 },
    ],
    bank: {
      name: "",
      account: "",
      ifsc: "",
      holder: "",
    },
    paymentMode: "Credit",
    qrCode: null,
    signature: null,
    terms: [""],
  });

  // 🔽 Download Invoice as PDF
const downloadInvoice = () => {
  const element = document.getElementById("invoice-preview");

  // Add PDF mode class for styling adjustments
  document.body.classList.add("pdf-mode");

  const options = {
    margin: 0,
    filename: `Invoice-${invoiceData.invoice.number || "draft"}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      letterRendering: true,
      scrollY: 0,
      x: 0,
      y: 0,
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait",
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  html2pdf()
    .set(options)
    .from(element)
    .save()
    .then(() => {
      document.body.classList.remove("pdf-mode");
    })
    .catch(err => {
      console.error("PDF Error:", err);
      document.body.classList.remove("pdf-mode");
    });
};


  return (
    <div className="invoice-container">
      {/* LEFT: FORM */}
      <div className="form-panel-container">
        <InvoiceForm
          invoiceData={invoiceData}
          setInvoiceData={setInvoiceData}
        />
      </div>

      {/* RIGHT: PREVIEW */}
      <div className="preview-panel-container">
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
          <button className="download-btn" onClick={downloadInvoice}>
            ⬇ Download Invoice
          </button>
        </div>

        <InvoicePreview invoiceData={invoiceData} />
      </div>
    </div>
  );
}
