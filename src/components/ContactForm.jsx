import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import FormWrapper from "./FormWrapper";

export default function ContactForm() {
  const [form, setForm] = useState({ from_name: "", from_email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.from_name || !form.from_email || !form.message) {
      setStatus("error");
      return;
    }
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { ...form, form_type: "Contact" },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ from_name: "", from_email: "", message: "" });
    } catch {
      setStatus("failed");
    }
  };

  return (
    <FormWrapper title="Contact Us" subtitle="Have a question? We'd love to hear from you.">
      <input name="from_name" placeholder="Your Name" value={form.from_name} onChange={handleChange} style={inputStyle} />
      <input name="from_email" placeholder="Your Email" value={form.from_email} onChange={handleChange} style={inputStyle} />
      <textarea name="message" placeholder="Your Message" value={form.message} onChange={handleChange} rows={5} style={{ ...inputStyle, resize: "vertical" }} />
      {status === "error" && <p style={errorText}>Please fill in all fields.</p>}
      {status === "success" && <p style={successText}>✅ Message sent successfully!</p>}
      {status === "failed" && <p style={errorText}>❌ Failed to send. Please try again.</p>}
      <button onClick={handleSubmit} style={btnStyle}>Send Message</button>
    </FormWrapper>
  );
}

const inputStyle = { display: "block", width: "100%", padding: "12px", marginBottom: "16px", borderRadius: "8px", border: "1px solid #444", background: "#2a2a2a", color: "white", fontSize: "1rem", boxSizing: "border-box" };
const btnStyle = { width: "100%", padding: "14px", background: "#e91e8c", color: "white", border: "none", borderRadius: "8px", fontSize: "1rem", cursor: "pointer" };
const successText = { color: "#4caf50", marginBottom: "12px" };
const errorText = { color: "#f44336", marginBottom: "12px" };