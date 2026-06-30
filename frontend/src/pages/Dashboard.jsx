import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { css, initials, completeness, BIODATA_FIELDS } from "../styles";
import { api } from "../services/api";
import BiodataForm from "./BiodataForm";
import Profile from "./Profile";

export default function Dashboard({ user, onLogout, onToast }) {
  const navigate = useNavigate();
  const [section, setSection] = useState("home");
  const [biodata, setBiodata] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api.getBiodata()
      .then((data) => { if (!cancelled) setBiodata(data.biodata); })
      .catch((err) => onToast(err.message, "error"))
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  const pct = completeness(biodata);
  const filled = biodata ? BIODATA_FIELDS.filter((f) => biodata[f] && biodata[f].toString().trim()).length : 0;

  const navItems = [
    { key: "home", label: "Dashboard", icon: "🏠" },
    { key: "biodata", label: "Biodata form", icon: "📋" },
    { key: "profile", label: "Profile", icon: "👤" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f5f5f3", fontFamily: "system-ui, sans-serif", color: "#1a1a18" }}>
      {/* Sidebar */}
      <div style={{ width: 220, minWidth: 220, background: "#fff", borderRight: "0.5px solid #d1cfc5", display: "flex", flexDirection: "column", padding: "16px 12px", gap: 4, minHeight: "100vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", marginBottom: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#185FA5" }} />
          <span style={{ fontWeight: 500, fontSize: 14 }}>Grant Auth</span>
        </div>
        {navItems.map(({ key, label, icon }) => (
          <div key={key} style={css.sidebarLink(section === key)} onClick={() => setSection(key)}>
            <span>{icon}</span> {label}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <hr style={{ ...css.divider, margin: "8px 0" }} />
        <div style={{ ...css.sidebarLink(false), color: "#A32D2D" }} onClick={handleLogout}>
          <span>🚪</span> Logout
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {loading ? (
          <div style={{ padding: "2rem", color: "#5f5e5a", fontSize: 14 }}>Loading your data...</div>
        ) : (
          <>
            {section === "home" && (
              <div style={{ padding: "2rem" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 500 }}>Welcome, {user.name.split(" ")[0]}!</h2>
                    <p style={{ fontSize: 13, color: "#5f5e5a", marginTop: 2 }}>Here's a summary of your profile status.</p>
                  </div>
                  <div style={css.avatar}>{initials(user.name)}</div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: "1.5rem" }}>
                  <div style={css.statCard}>
                    <div style={{ fontSize: 12, color: "#888780", marginBottom: 6 }}>Profile status</div>
                    <span style={css.badge(biodata ? "success" : "accent")}>{biodata ? "Filled" : "Pending"}</span>
                  </div>
                  <div style={css.statCard}>
                    <div style={{ fontSize: 12, color: "#888780", marginBottom: 6 }}>Fields filled</div>
                    <div style={{ fontSize: 20, fontWeight: 500 }}>{filled} / {BIODATA_FIELDS.length}</div>
                  </div>
                  <div style={css.statCard}>
                    <div style={{ fontSize: 12, color: "#888780", marginBottom: 6 }}>Completeness</div>
                    <div style={{ fontSize: 20, fontWeight: 500 }}>{pct}%</div>
                  </div>
                </div>

                <div style={{ ...css.card, marginBottom: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>Biodata completeness</span>
                    <span style={{ fontSize: 13, color: "#5f5e5a" }}>{pct}%</span>
                  </div>
                  <div style={css.progressBar}>
                    <div style={{ height: "100%", background: "#185FA5", borderRadius: 4, width: `${pct}%`, transition: "width .3s" }} />
                  </div>
                  <p style={{ fontSize: 12, color: "#888780", marginTop: 10 }}>
                    {pct === 100 ? "Your biodata is complete!" : filled === 0 ? "Fill in your biodata to improve completeness." : `Keep going — ${BIODATA_FIELDS.length - filled} fields remaining.`}
                  </p>
                </div>

                <div style={css.card}>
                  <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 14 }}>Quick actions</h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    <button style={css.btnSecondary} onClick={() => setSection("biodata")}>📋 Fill biodata</button>
                    <button style={css.btnSecondary} onClick={() => setSection("profile")}>👁 View profile</button>
                    <button style={css.btnDanger} onClick={handleLogout}>🚪 Logout</button>
                  </div>
                </div>
              </div>
            )}

            {section === "biodata" && (
              <BiodataForm biodata={biodata} onSaved={setBiodata} onToast={onToast} />
            )}

            {section === "profile" && (
              <Profile
                user={user}
                biodata={biodata}
                onEdit={() => setSection("biodata")}
                onDeleted={() => setBiodata(null)}
                onToast={onToast}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
