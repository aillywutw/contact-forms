export default function FormWrapper({ children, title, subtitle }) {
    return (
      <div style={{
        background: "#1a1a1a",
        borderRadius: "16px",
        padding: "40px",
        width: "100%",
        maxWidth: "560px",
        margin: "0 auto",
      }}>
        <h2 style={{ color: "white", marginBottom: "8px" }}>{title}</h2>
        <p style={{ color: "#aaa", marginBottom: "32px", fontSize: "0.9rem" }}>{subtitle}</p>
        {children}
      </div>
    );
  }