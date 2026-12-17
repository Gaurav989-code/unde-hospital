import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiPlus,
  FiTrash2,
  FiPrinter,
  FiRefreshCw,
  FiArrowLeft,
} from "react-icons/fi";
import "./Billing.css";

const STORAGE_KEY = "undeNextBillNumber";

const defaultParticulars = [
  "Bed Charges",
  "Nursing",
  "Anaesthesia",
  "Narco - Injections/ECT'S",
  "Consultation Charges",
  "Review / Counselling",
  "I.V. Fluids",
  "Injectables",
  "Other Charges",
];

const today = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().split("T")[0];
};

const initialForm = () => ({
  patientName: "",
  address: "",
  billDate: today(),
  admissionDate: "",
  dischargeDate: "",
  particulars: defaultParticulars.map((name, id) => ({
    id,
    name,
    amount: "",
  })),
});

const numberToWords = (number) => {
  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];

  const tens = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];

  const convert = (n) => {
    if (n < 20) return ones[n];
    if (n < 100) {
      return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
    }
    if (n < 1000) {
      return (
        ones[Math.floor(n / 100)] +
        " Hundred" +
        (n % 100 ? " " + convert(n % 100) : "")
      );
    }
    return "";
  };

  if (!Number.isSafeInteger(number) || number < 0) return "";
  if (number === 0) return "Zero";

  const units = [
    [10000000, "Crore"],
    [100000, "Lakh"],
    [1000, "Thousand"],
    [1, ""],
  ];

  let result = "";

  for (const [value, label] of units) {
    const part = Math.floor(number / value);
    if (part > 0) {
      result += convert(part) + (label ? " " + label : "") + " ";
      number %= value;
    }
  }

  return result.trim();
};

export default function Billing() {
  const navigate = useNavigate();

  const [billNo, setBillNo] = useState(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isInteger(saved) && saved >= 143 ? saved : 143;
  });

  const [form, setForm] = useState(initialForm);

  const total = useMemo(
    () =>
      form.particulars.reduce(
        (sum, item) => sum + (Number(item.amount) || 0),
        0,
      ),
    [form.particulars],
  );

  const amountInWords = useMemo(() => {
    const rupees = Math.floor(total);
    const paise = Math.round((total - rupees) * 100);

    let words = numberToWords(rupees) + " Rupees";
    if (paise) words += " and " + numberToWords(paise) + " Paise";

    return words + " Only";
  }, [total]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(billNo));
  }, [billNo]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateParticular = (id, field, value) => {
    setForm((prev) => ({
      ...prev,
      particulars: prev.particulars.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const addParticular = () => {
    setForm((prev) => ({
      ...prev,
      particulars: [
        ...prev.particulars,
        {
          id: Date.now() + Math.random(),
          name: "",
          amount: "",
        },
      ],
    }));
  };

  const removeParticular = (id) => {
    setForm((prev) => ({
      ...prev,
      particulars: prev.particulars.filter((item) => item.id !== id),
    }));
  };

  const handlePrint = () => {
    if (!form.patientName.trim()) {
      alert("Please enter patient name.");
      return;
    }

    if (total < 0) return;

    window.print();

    setBillNo((prev) => prev + 1);
  };

  // Reset form and scroll to the bill
  const newBill = () => {
    setForm(initialForm());

    requestAnimationFrame(() => {
      document.querySelector(".billing-paper")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <div className="billing-page">
      {/* Top Dashboard Button */}
      <div className="billing-toolbar no-print">
        <div>
          <p className="billing-eyebrow">UNDE HOSPITAL</p>
          <h1>Billing & Cash Memo</h1>
          <p>Create and print patient cash memos.</p>
        </div>

        <button
          className="billing-reset-btn"
          onClick={() => navigate("/staff/dashboard")}
        >
          <FiArrowLeft />
          Back to Dashboard
        </button>
      </div>

      {/* Bill Paper */}
      <div className="billing-paper">
        <div className="memo-header">
          <div className="memo-hospital">
            <h1>UNDE HOSPITAL</h1>
            <p>Opp. Ganpati Mandir, Subash Colony,</p>
            <p>Shrirampur, Dist. Ahilyanagar, Maharashtra</p>
            <p>Phone: (02422) 222414</p>
          </div>

          <div className="memo-title">
            <h2>CASH MEMO</h2>
            <p>
              Bill No. <strong>{billNo}</strong>
            </p>
            <p>Reg. No. 79176</p>
          </div>
        </div>

        <div className="memo-patient-grid">
          <label className="memo-field full">
            Patient Name
            <input
              value={form.patientName}
              onChange={(e) => updateField("patientName", e.target.value)}
              placeholder="Enter patient name"
            />
          </label>

          <label className="memo-field full">
            Address
            <textarea
              value={form.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="Enter patient address"
              rows={2}
            />
          </label>

          <label className="memo-field">
            Bill Date
            <input
              type="date"
              value={form.billDate}
              onChange={(e) => updateField("billDate", e.target.value)}
            />
          </label>

          <label className="memo-field">
            Admission Date
            <input
              type="date"
              value={form.admissionDate}
              onChange={(e) => updateField("admissionDate", e.target.value)}
            />
          </label>

          <label className="memo-field">
            Discharge Date
            <input
              type="date"
              value={form.dischargeDate}
              onChange={(e) => updateField("dischargeDate", e.target.value)}
            />
          </label>
        </div>

        <div className="memo-particulars">
          <div className="memo-table-head">
            <span>Particulars</span>
            <span>Amount (₹)</span>
            <span className="no-print">Action</span>
          </div>

          {form.particulars.map((item) => (
            <div className="memo-item-row" key={item.id}>
              <input
                value={item.name}
                onChange={(e) =>
                  updateParticular(item.id, "name", e.target.value)
                }
                placeholder="Particular name"
                aria-label="Particular name"
              />

              <input
                type="number"
                min="0"
                step="0.01"
                value={item.amount}
                onChange={(e) =>
                  updateParticular(item.id, "amount", e.target.value)
                }
                placeholder="0.00"
                aria-label="Amount"
              />

              <button
                className="memo-delete no-print"
                onClick={() => removeParticular(item.id)}
                title="Remove particular"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        <button className="memo-add-btn no-print" onClick={addParticular}>
          <FiPlus /> Add Particular
        </button>

        <div className="memo-total">
          <div className="memo-words">
            <strong>Amount in Words:</strong>
            <p>{amountInWords}</p>
          </div>

          <div className="memo-total-value">
            <span>Grand Total</span>
            <strong>
              ₹{" "}
              {total.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </strong>
          </div>
        </div>

        <div className="memo-signatures">
          <span>Patient Signature</span>
          <span>Authorised Signature</span>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="billing-bottom-actions no-print">
        <button className="billing-reset-btn" onClick={newBill}>
          <FiRefreshCw />
          New Bill
        </button>

        <button className="billing-print-btn" onClick={handlePrint}>
          <FiPrinter />
          Print Bill
        </button>
      </div>
    </div>
  );
}
