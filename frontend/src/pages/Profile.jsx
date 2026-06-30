import { css, initials, completeness } from "../styles";
import { api } from "../services/api";

export default function Profile({ user, biodata, onEdit, onDeleted, onToast }) {
  if (!biodata || !biodata.fullname) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: "1.5rem" }}>Your profile</h2>
        <div style={{ ...css.card, textAlign: "center", padding: "3rem" }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>📄</div>
          <p style={{ color: "#5f5e5a", fontSize: 14 }}>No biodata saved yet.</p>
          <button style={{ ...css.btnPrimary, marginTop: 14 }} onClick={onEdit}>Fill biodata</button>
        </div>
      </div>
    );
  }

  const pct = completeness(biodata);
  const detailRows = [
    ["Date of birth", biodata.dob || "–"],
    ["Gender", biodata.gender || "–"],
    ["Phone", biodata.phone || "–"],
    ["Address", biodata.address || "–"],
    ["Education", biodata.education || "–"],
    ["College", biodata.college || "–"],
    ["Experience", biodata.experience || "–"],
  ];

  const handleDelete = async () => {
    if (!window.confirm("Delete your biodata? This cannot be undone.")) return;
    try {
      await api.deleteBiodata();
      onDeleted();
      onToast("Biodata deleted.", "error");
    } catch (err) {
      onToast(err.message, "error");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 500 }}>Your profile</h2>
          <p style={{ fontSize: 13, color: "#5f5e5a", marginTop: 2 }}>Your saved biodata details.</p>
        </div>
        <button style={css.btnSecondary} onClick={onEdit}>✏️ Edit</button>
      </div>

      <div style={{ ...css.card, marginBottom: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: "1.25rem" }}>
          {biodata.photo
            ? <img src={biodata.photo} alt="" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }} onError={(e) => { e.target.style.display = "none"; }} />
            : <div style={{ ...css.avatar, width: 56, height: 56, fontSize: 20 }}>{initials(biodata.fullname)}</div>}
          <div>
            <div style={{ fontSize: 17, fontWeight: 500 }}>{biodata.fullname}</div>
            <div style={{ fontSize: 13, color: "#5f5e5a" }}>{biodata.email || user.email}</div>
            <div style={{ marginTop: 6 }}>
              <span style={css.badge(pct === 100 ? "success" : "accent")}>{pct}% complete</span>
            </div>
          </div>
        </div>
        <hr style={{ ...css.divider, margin: "0 0 1rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 24px" }}>
          {detailRows.map(([k, v]) => (
            <div key={k}>
              <div style={{ fontSize: 12, color: "#888780", marginBottom: 2 }}>{k}</div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
            </div>
          ))}
          {biodata.resume && (
            <div>
              <div style={{ fontSize: 12, color: "#888780", marginBottom: 2 }}>Resume</div>
              <a href={biodata.resume} target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 500, color: "#185FA5" }}>View resume ↗</a>
            </div>
          )}
        </div>
      </div>

      {biodata.skills && (
        <div style={{ ...css.card, marginBottom: "1rem" }}>
          <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 10 }}>Skills</h3>
          <div>
            {biodata.skills.split(",").map((s) => (
              <span key={s} style={css.tag}>{s.trim()}</span>
            ))}
          </div>
        </div>
      )}

      <div style={{ ...css.card, display: "flex", gap: 10 }}>
        <button style={css.btnSecondary} onClick={onEdit}>✏️ Edit biodata</button>
        <button style={css.btnDanger} onClick={handleDelete}>🗑 Delete biodata</button>
      </div>
    </div>
  );
}
