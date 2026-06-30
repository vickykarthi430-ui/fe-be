import { useState } from "react";
import { css } from "../styles";
import { api } from "../services/api";

const EMPTY = {
  fullname: "", dob: "", gender: "", phone: "", address: "", email: "",
  education: "", college: "", skills: "", experience: "", resume: "", photo: "",
};

export default function BiodataForm({ biodata, onSaved, onToast }) {
  const [form, setForm] = useState({ ...EMPTY, ...biodata });
  const [saving, setSaving] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = await api.saveBiodata(form);
      onSaved(data.biodata);
      onToast("Biodata saved successfully!", "success");
    } catch (err) {
      onToast(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  const handleClear = () => setForm(EMPTY);

  const Field = ({ label, children }) => (
    <div style={css.fieldGroup}>
      <label style={css.label}>{label}</label>
      {children}
    </div>
  );

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: 20, fontWeight: 500 }}>Biodata form</h2>
        <p style={{ fontSize: 13, color: "#5f5e5a", marginTop: 2 }}>Fill in your personal and academic details.</p>
      </div>

      <div style={css.card}>
        <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 14, color: "#5f5e5a" }}>Personal information</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Full name">
            <input style={css.input} placeholder="Full name" value={form.fullname} onChange={set("fullname")} />
          </Field>
          <Field label="Date of birth">
            <input style={css.input} type="date" value={form.dob} onChange={set("dob")} />
          </Field>
          <Field label="Gender">
            <select style={css.input} value={form.gender} onChange={set("gender")}>
              <option value="">Select</option>
              {["Male", "Female", "Non-binary", "Prefer not to say"].map((g) => <option key={g}>{g}</option>)}
            </select>
          </Field>
          <Field label="Phone">
            <input style={css.input} type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set("phone")} />
          </Field>
        </div>
        <Field label="Address">
          <input style={css.input} placeholder="Full postal address" value={form.address} onChange={set("address")} />
        </Field>
        <Field label="Email">
          <input style={css.input} type="email" placeholder="Contact email" value={form.email} onChange={set("email")} />
        </Field>

        <hr style={css.divider} />
        <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 14, color: "#5f5e5a" }}>Academic & professional</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Highest education">
            <select style={css.input} value={form.education} onChange={set("education")}>
              <option value="">Select</option>
              {["High School", "Diploma", "B.Tech / B.E", "B.Sc / B.A", "M.Tech / M.E", "MBA", "Ph.D"].map((e) => <option key={e}>{e}</option>)}
            </select>
          </Field>
          <Field label="College / University">
            <input style={css.input} placeholder="Institution name" value={form.college} onChange={set("college")} />
          </Field>
        </div>
        <Field label="Skills (comma-separated)">
          <input style={css.input} placeholder="e.g. Python, React, Data Analysis" value={form.skills} onChange={set("skills")} />
        </Field>
        <Field label="Experience summary">
          <textarea style={{ ...css.input, resize: "vertical" }} rows={3} placeholder="Brief description of your professional experience" value={form.experience} onChange={set("experience")} />
        </Field>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Resume link">
            <input style={css.input} type="url" placeholder="https://drive.google.com/..." value={form.resume} onChange={set("resume")} />
          </Field>
          <Field label="Photo URL">
            <input style={css.input} type="url" placeholder="https://..." value={form.photo} onChange={set("photo")} />
          </Field>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button style={{ ...css.btnPrimary, opacity: saving ? 0.7 : 1 }} onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "💾 Save biodata"}
          </button>
          <button style={css.btnSecondary} onClick={handleClear}>✕ Clear</button>
        </div>
      </div>
    </div>
  );
}
