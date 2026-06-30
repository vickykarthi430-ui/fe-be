import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { css } from "../styles";
import { api } from "../services/api";

export default function Login({ onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await api.login(form.email, form.password);
      onAuth(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ ...css.page, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1rem" }}>
      <div style={{ width: "100%", maxWidth: 480 }}>
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <img
            src="frontend/src/grant dp.html"
            alt="App logo"
            style={{ width: 56, height: 56, borderRadius: 14, objectFit: "cover", marginBottom: 16 }}
          />
          <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 6 }}>Welcome back</h2>
          <p style={{ fontSize: 13, color: "#5f5e5a" }}>Sign in to access your dashboard</p>
        </div>
        <div style={css.card}>
          <div style={css.fieldGroup}>
            <label style={css.label}>Email address</label>
            <input style={css.input} type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} />
          </div>
          <div style={{ ...css.fieldGroup, marginBottom: 20 }}>
            <label style={css.label}>Password</label>
            <input
              style={css.input}
              type="password"
              placeholder="Your password"
              value={form.password}
              onChange={set("password")}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            {error && <div style={css.errorMsg}>{error}</div>}
          </div>
          <button style={{ ...css.btnPrimary, width: "100%", justifyContent: "center", opacity: loading ? 0.7 : 1 }} onClick={handleSubmit} disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
          <p style={{ textAlign: "center", fontSize: 13, color: "#5f5e5a", marginTop: 14 }}>
            No account? <Link to="/register" style={{ color: "#185FA5" }}>Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
