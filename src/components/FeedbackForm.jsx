import { useState } from "react";
import emailjs from "@emailjs/browser";
import FormWrapper from "./FormWrapper";

export default function FeedbackForm() {
  const [form, setForm] = useState({ from_name: "", from_email: "", message: "" });
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.from_name || !form.from_email || !form.message || rating === 0) {
      setStatus("error");
      return;
    }
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { ...form, form_type: `Feedback (Rating: ${rating}/5)` },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ from_name: "", from_email: "", message: "" });
      setRating(0);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <FormWrapper title="Feedback" subtitle="We value your feedback. Let us know how we're doing.">
      <input name="from_name" placeholder="Your Name" value={form.from_name} onChange={handleChange} style={inputStyle} />
      <input name="from_email" placeholder="Your Email" value={form.from_email} onChange={handleChange} style={inputStyle} />

      {/* Star Rating */}
      <div style={{ marginBottom: "16px" }}>
        <p style={{ color: "#aaa", fontSize: "0.9rem", marginBottom: "8px" }}>Rating</p>
        <div style={{ display: "flex", gap: "8px" }}>
          {[1, 2, 3, 4, 5].map(star => (
            <span
              key={star}
              onClick={() => setRating(star)}
              style={{ fontSize: "1.8rem", cursor: "pointer", color: star <= rating ? "#f5c518" : "#444" }}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      <textarea name="message" placeholder="Your Feedback" value={form.message} onChange={handleChange} rows={5} style={{ ...inputStyle, resize: "vertical" }} />
      {status === "error" && <p style={errorText}>Please fill in all fields and select a rating.</p>}
      {status === "success" && <p style={successText}>✅ Feedback sent successfully!</p>}
      {status === "failed" && <p style={errorText}>❌ Failed to send. Please try again.</p>}
      <button onClick={handleSubmit} style={btnStyle}>Submit Feedback</button>
    </FormWrapper>
  );
}

const inputStyle = { display: "block", width: "100%", padding: "12px", marginBottom: "16px", borderRadius: "8px", border: "1px solid #444", background: "#2a2a2a", color: "white", fontSize: "1rem", boxSizing: "border-box" };
const btnStyle = { width: "100%", padding: "14px", background: "#e91e8c", color: "white", border: "none", borderRadius: "8px", fontSize: "1rem", cursor: "pointer" };
const successText = { color: "#4caf50", marginBottom: "12px" };
const errorText = { color: "#f44336", marginBottom: "12px" };