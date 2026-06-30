export const css = {
  page: { minHeight: "100vh", background: "#f5f5f3", fontFamily: "system-ui, sans-serif", color: "#1a1a18" },
  card: { background: "#fff", border: "0.5px solid #d1cfc5", borderRadius: 12, padding: "1.5rem" },
  input: {
    width: "100%", padding: "9px 12px", border: "0.5px solid #d1cfc5",
    borderRadius: 8, fontSize: 14, fontFamily: "inherit", outline: "none",
    background: "#fff", color: "#1a1a18", boxSizing: "border-box",
  },
  label: { fontSize: 13, color: "#5f5e5a", marginBottom: 5, display: "block" },
  btnPrimary: {
    display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 18px",
    borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer",
    background: "#185FA5", color: "#fff", border: "none", fontFamily: "inherit",
  },
  btnSecondary: {
    display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 18px",
    borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer",
    background: "#fff", color: "#1a1a18", border: "0.5px solid #b0aea4", fontFamily: "inherit",
  },
  btnDanger: {
    display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 18px",
    borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer",
    background: "#FCEBEB", color: "#A32D2D", border: "0.5px solid #F7C1C1", fontFamily: "inherit",
  },
  errorMsg: { fontSize: 12, color: "#A32D2D", marginTop: 4 },
  fieldGroup: { marginBottom: 16 },
  divider: { border: "none", borderTop: "0.5px solid #d1cfc5", margin: "1.5rem 0" },
  avatar: {
    width: 48, height: 48, borderRadius: "50%", background: "#E6F1FB",
    color: "#0C447C", display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 500, fontSize: 16,
  },
  sidebarLink: (active) => ({
    display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
    borderRadius: 8, fontSize: 14, cursor: "pointer", transition: "background .12s",
    background: active ? "#E6F1FB" : "transparent",
    color: active ? "#0C447C" : "#5f5e5a",
  }),
  statCard: { background: "#f1efe8", borderRadius: 8, padding: "1rem" },
  tag: {
    display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 12,
    background: "#f1efe8", color: "#5f5e5a", border: "0.5px solid #d1cfc5", margin: 2,
  },
  progressBar: { background: "#f1efe8", borderRadius: 4, height: 6, overflow: "hidden" },
  badge: (type) => ({
    display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500,
    background: type === "success" ? "#E1F5EE" : "#E6F1FB",
    color: type === "success" ? "#0F6E56" : "#0C447C",
  }),
};

export const initials = (name = "") =>
  name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2) || "?";

export const BIODATA_FIELDS = [
  "fullname", "dob", "gender", "phone", "address", "email",
  "education", "college", "skills", "experience", "resume", "photo",
];

export const completeness = (bd) => {
  if (!bd) return 0;
  const filled = BIODATA_FIELDS.filter((f) => bd[f] && bd[f].toString().trim()).length;
  return Math.round((filled / BIODATA_FIELDS.length) * 100);
};
