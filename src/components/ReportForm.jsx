import { useState } from "react";
import emailjs from "@emailjs/browser";
import FormWrapper from "./FormWrapper";

const REPORT_TYPES = ["Spam", "Harassment", "Inappropriate Content", "Copyright Violation", "Other"];

export default function ReportForm() {
  const [form, setForm] = useState({ from_name: "", from_email: "", message: "" });
  const [reportType, setReportType] = useState("");
  const [status, setStatus] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.from_name || !form.from_email || !form.message || !reportType) {
      setStatus("error");
      return;
    }
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { ...form, form_type: `Report - ${reportType}` },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ from_name: "", from_email: "", message: "" });
      setReportType("");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <FormWrapper title="Report" subtitle="Help us keep the community safe by reporting issues.">
      <input name="from_name" placeholder="Your Name" value={form.from_name} onChange={handleChange} style={inputStyle} />
      <input name="from_email" placeholder="Your Email" value={form.from_email} onChange={handleChange} style={inputStyle} />

      {/* Report Type */}
      <div style={{ marginBottom: "16px" }}>
        <p style={{ color: "#aaa", fontSize: "0.9rem", marginBottom: "8px" }}>Report Type</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {REPORT_TYPES.map(type => (
            <button
              key={type}
              onClick={() => setReportType(type)}
              style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: "1px solid",
                borderColor: reportType === type ? "#e91e8c" : "#444",
                background: reportType === type ? "#e91e8c22" : "transparent",
                color: reportType === type ? "#e91e8c" : "#aaa",
                cursor: "pointer",
                fontSize: "0.85rem",
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <textarea name="message" placeholder="Describe the issue..." value={form.message} onChange={handleChange} rows={5} style={{ ...inputStyle, resize: "vertical" }} />
      {status === "error" && <p style={errorText}>Please fill in all fields and select a report type.</p>}
      {status === "success" && <p style={successText}>✅ Report submitted successfully!</p>}
      {status === "failed" && <p style={errorText}>❌ Failed to submit. Please try again.</p>}
      <button onClick={handleSubmit} style={btnStyle}>Submit Report</button>
    </FormWrapper>
  );
}

const inputStyle = { display: "block", width: "100%", padding: "12px", marginBottom: "16px", borderRadius: "8px", border: "1px solid #444", background: "#2a2a2a", color: "white", fontSize: "1rem", boxSizing: "border-box" };
const btnStyle = { width: "100%", padding: "14px", background: "#e91e8c", color: "white", border: "none", borderRadius: "8px", fontSize: "1rem", cursor: "pointer" };
const successText = { color: "#4caf50", marginBottom: "12px" };
const errorText = { color: "#f44336", marginBottom: "12px" };