import { useState } from "react";

/* ───── Fitts’ Law Function ───── */
function fittsIndex(D, W) {
  return Math.log2(D / W + 1);
}

/* ───── Draggable Button ───── */
function Button({ btn, update }) {
  return (
    <div
      onMouseDown={(e) => {
        const offsetX = e.clientX - btn.x;
        const offsetY = e.clientY - btn.y;

        const move = (ev) => {
          update(btn.id, {
            x: ev.clientX - offsetX,
            y: ev.clientY - offsetY
          });
        };

        const up = () => {
          window.removeEventListener("mousemove", move);
          window.removeEventListener("mouseup", up);
        };

        window.addEventListener("mousemove", move);
        window.addEventListener("mouseup", up);
      }}
      style={{
        position: "absolute",
        left: btn.x,
        top: btn.y,
        width: btn.size,
        height: btn.size,
        background: "linear-gradient(135deg,#a855f7,#6366f1)",
        color: "white",
        borderRadius: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "grab",
        fontWeight: "bold",
        boxShadow: "0 0 12px rgba(168,85,247,0.6)"
      }}
    >
      {btn.label}
    </div>
  );
}

/* ───── MAIN APP ───── */
export default function App() {
  const [buttons, setButtons] = useState([
    { id: 1, x: 80, y: 100, size: 65, label: "A" },
    { id: 2, x: 320, y: 140, size: 65, label: "B" },
    { id: 3, x: 550, y: 200, size: 65, label: "C" },
    { id: 4, x: 200, y: 350, size: 65, label: "D" },
    { id: 5, x: 500, y: 350, size: 65, label: "E" }
  ]);

  const update = (id, pos) => {
    setButtons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...pos } : b))
    );
  };

  /* ───── Fitts Calculations ───── */
  const values = [];

  for (let i = 1; i < buttons.length; i++) {
    const a = buttons[i - 1];
    const b = buttons[i];

    const D = Math.hypot(b.x - a.x, b.y - a.y);
    const W = b.size;

    values.push(fittsIndex(D, W));
  }

  const avg =
    values.length > 0
      ? (values.reduce((s, v) => s + v, 0) / values.length).toFixed(2)
      : 0;

  const grade =
    avg < 2 ? "Excellent UX 🎯" :
    avg < 3 ? "Good UX 👍" :
    "Poor UX ⚠️";

  return (
    <div className="app">

      {/* HEADER */}
      <h1>Fitts’ Law UI Optimizer</h1>

      <div className="container">

        {/* DESIGN AREA */}
        <div className="canvas">
          {buttons.map((b) => (
            <Button key={b.id} btn={b} update={update} />
          ))}
        </div>

        {/* ANALYTICS */}
        <div className="panel">

          <h2>UX Analytics</h2>

          <p>Average Index: <b>{avg}</b></p>
          <p>Status: <b>{grade}</b></p>

          <hr />

          <h3>Distances</h3>

          {buttons.map((b, i) => {
            if (i === 0) return null;

            const prev = buttons[i - 1];
            const D = Math.round(
              Math.hypot(b.x - prev.x, b.y - prev.y)
            );

            return (
              <p key={i}>
                {prev.label} → {b.label} = {D}px
              </p>
            );
          })}

          <hr />

          <p className="hint">
            Drag buttons to optimize UI layout
          </p>

        </div>

      </div>
    </div>
  );
}