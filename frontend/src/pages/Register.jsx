import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { css } from "../styles";
import { api } from "../services/api";

export default function Register({ onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    if (!form.name || !form.email || !form.password) return setError("All fields are required.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");

    setLoading(true);
    try {
      const data = await api.register(form.name, form.email, form.password);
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
          <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 6 }}>Create your account</h2>
          <p style={{ fontSize: 13, color: "#5f5e5a" }}>Fill in the details to get started</p>
        </div>
        <div style={css.card}>
          <div style={css.fieldGroup}>
            <label style={css.label}>Full name</label>
            <input style={css.input} placeholder="e.g. Priya Sharma" value={form.name} onChange={set("name")} />
          </div>
          <div style={css.fieldGroup}>
            <label style={css.label}>Email address</label>
            <input style={css.input} type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} />
          </div>
          <div style={css.fieldGroup}>
            <label style={css.label}>Password</label>
            <input style={css.input} type="password" placeholder="At least 6 characters" value={form.password} onChange={set("password")} />
          </div>
          <div style={{ ...css.fieldGroup, marginBottom: 20 }}>
            <label style={css.label}>Confirm password</label>
            <input
              style={css.input}
              type="password"
              placeholder="Repeat your password"
              value={form.confirm}
              onChange={set("confirm")}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            {error && <div style={css.errorMsg}>{error}</div>}
          </div>
          <button style={{ ...css.btnPrimary, width: "100%", justifyContent: "center", opacity: loading ? 0.7 : 1 }} onClick={handleSubmit} disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
          <p style={{ textAlign: "center", fontSize: 13, color: "#5f5e5a", marginTop: 14 }}>
            Already have an account? <Link to="/login" style={{ color: "#185FA5" }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
