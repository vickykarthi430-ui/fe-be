import { useEffect } from "react";

export default function Toast({ message, type, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        padding: "10px 18px",
        borderRadius: 8,
        fontSize: 13,
        fontWeight: 500,
        zIndex: 99,
        background: type === "success" ? "#E1F5EE" : "#FCEBEB",
        color: type === "success" ? "#0F6E56" : "#A32D2D",
        border: `0.5px solid ${type === "success" ? "#9FE1CB" : "#F7C1C1"}`,
      }}
    >
      {message}
    </div>
  );
}
