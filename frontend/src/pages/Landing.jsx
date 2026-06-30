import { useNavigate } from "react-router-dom";
import { css } from "../styles";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ ...css.page, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", padding: "3rem 1rem", textAlign: "center" }}>
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: "#185FA5", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
          <span style={{ fontSize: 28, color: "#fff" }}>🪪</span>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 500, marginBottom: 8 }}>Grant Auth System</h1>
        <p style={{ color: "#5f5e5a", fontSize: 15, maxWidth: 340, lineHeight: 1.6, margin: "0 auto" }}>
          Secure authentication and biodata management for grant applicants.
        </p>
      </div>
      <div style={{ ...css.card, width: "100%", maxWidth: 360 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <button style={{ ...css.btnPrimary, width: "100%", justifyContent: "center" }} onClick={() => navigate("/register")}>
            + Create account
          </button>
          <button style={{ ...css.btnSecondary, width: "100%", justifyContent: "center" }} onClick={() => navigate("/login")}>
            Sign in
          </button>
        </div>
        <hr style={css.divider} />
        <p style={{ fontSize: 12, color: "#888780", textAlign: "center" }}>
          Connects to the Flask API at localhost:5000
        </p>
      </div>
    </div>
  );
}
