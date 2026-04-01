import { useState } from "react";
import { motion } from "framer-motion";
import ContactForm from "./components/ContactForm";
import FeedbackForm from "./components/FeedbackForm";
import ReportForm from "./components/ReportForm";

const TABS = ["Contact", "Feedback", "Report"];

export default function App() {
  const [activeTab, setActiveTab] = useState("Contact");

  const renderForm = () => {
    if (activeTab === "Contact") return <ContactForm />;
    if (activeTab === "Feedback") return <FeedbackForm />;
    if (activeTab === "Report") return <ReportForm />;
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", fontFamily: "sans-serif", padding: "40px 20px" }}>
      <h1 style={{ textAlign: "center", color: "white", fontSize: "2rem", marginBottom: "32px" }}>
        📬 Contact Forms
      </h1>

      {/* Tabs */}
      <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "32px" }}>
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "10px 24px",
              borderRadius: "20px",
              border: "1px solid",
              borderColor: activeTab === tab ? "#e91e8c" : "#444",
              background: activeTab === tab ? "#e91e8c" : "transparent",
              color: "white",
              cursor: "pointer",
              fontSize: "0.95rem",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Form */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {renderForm()}
      </motion.div>
    </div>
  );
}