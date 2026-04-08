import { useEffect, useState, useCallback } from "react";
import { Eye, EyeOff, Plus, Trash2, Monitor, Radio, X, CheckCircle, AlertTriangle, ChevronDown } from "lucide-react";

// ── Toast System ──────────────────────────────────────────────────────────────
function Toast({ toasts, remove }) {
  return (
    <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg shadow-2xl text-sm font-medium"
          style={{
            background: t.type === "success" ? "#0f2e1a" : "#2e0f0f",
            border: `1px solid ${t.type === "success" ? "#22c55e40" : "#ef444440"}`,
            color: t.type === "success" ? "#4ade80" : "#f87171",
            minWidth: "260px",
            animation: "slideIn 0.25s ease",
          }}
        >
          {t.type === "success" ? (
            <CheckCircle size={16} style={{ color: "#4ade80", flexShrink: 0 }} />
          ) : (
            <AlertTriangle size={16} style={{ color: "#f87171", flexShrink: 0 }} />
          )}
          <span style={{ flex: 1 }}>{t.message}</span>
          <button onClick={() => remove(t.id)} style={{ opacity: 0.6 }} className="hover:opacity-100">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

// ── Confirm Delete Modal ──────────────────────────────────────────────────────
function ConfirmModal({ item, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}>
      <div
        className="rounded-xl p-6 shadow-2xl w-[360px]"
        style={{ background: "#12151c", border: "1px solid #2a2e3a" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="rounded-full p-2" style={{ background: "#2e1515" }}>
            <Trash2 size={18} style={{ color: "#f87171" }} />
          </div>
          <div>
            <h3 className="font-bold text-white text-base">Hapus Overlay</h3>
            <p className="text-xs" style={{ color: "#6b7280" }}>Aksi ini tidak bisa dibatalkan</p>
          </div>
        </div>
        <p className="text-sm mb-5" style={{ color: "#9ca3af" }}>
          Yakin ingin menghapus overlay untuk{" "}
          <span className="font-semibold text-white">"{item.name}"</span>?
        </p>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 py-2 rounded-lg text-sm font-medium transition-all"
            style={{ background: "#1e2230", color: "#9ca3af", border: "1px solid #2a2e3a" }}
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{ background: "#991b1b", color: "#fef2f2" }}
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Add Overlay Modal ─────────────────────────────────────────────────────────
function AddModal({ onClose, onSave }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [template, setTemplate] = useState("1");
  const [photo, setPhoto] = useState(null);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}>
      <div
        className="rounded-xl p-6 shadow-2xl w-[420px]"
        style={{ background: "#12151c", border: "1px solid #2a2e3a" }}
      >
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2">
            <div className="rounded-md p-1.5" style={{ background: "#0f2233" }}>
              <Plus size={16} style={{ color: "#38bdf8" }} />
            </div>
            <h2 className="text-base font-bold text-white">Tambah Overlay</h2>
          </div>
          <button onClick={onClose} className="rounded-md p-1 transition-colors" style={{ color: "#6b7280" }}>
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>Nama</label>
            <input
              placeholder="Masukkan nama..."
              className="w-full px-3 py-2 rounded-lg text-sm text-white outline-none transition-all"
              style={{ background: "#1a1e2a", border: "1px solid #2a2e3a", color: "#e5e7eb" }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={e => e.target.style.borderColor = "#38bdf8"}
              onBlur={e => e.target.style.borderColor = "#2a2e3a"}
            />
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>Role / Jabatan</label>
            <input
              placeholder="Masukkan role..."
              className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-all"
              style={{ background: "#1a1e2a", border: "1px solid #2a2e3a", color: "#e5e7eb" }}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              onFocus={e => e.target.style.borderColor = "#38bdf8"}
              onBlur={e => e.target.style.borderColor = "#2a2e3a"}
            />
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>Template</label>
            <div className="relative">
              <select
                className="w-full px-3 py-2 rounded-lg text-sm outline-none appearance-none"
                style={{ background: "#1a1e2a", border: "1px solid #2a2e3a", color: "#e5e7eb" }}
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
              >
                <option value="1">Template 1 — Classic Bar</option>
                <option value="2">Template 2 — Side Card</option>
                <option value="3">Template 3 — Full Slide</option>
                <option value="4">Template 4 — Marquee</option>
                <option value="5">Template 5 — Marquee Gaming</option>
                <option value="6">Template 6 — Gaming Facecam</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#6b7280" }} />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>Foto (opsional)</label>
            <label
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm cursor-pointer transition-all"
              style={{ background: "#1a1e2a", border: "1px dashed #2a2e3a", color: photo ? "#38bdf8" : "#6b7280" }}
            >
              <Plus size={14} />
              <span className="truncate">{photo ? photo.name : "Pilih file foto..."}</span>
              <input type="file" className="hidden" onChange={(e) => setPhoto(e.target.files[0])} />
            </label>
          </div>
        </div>

        <div className="flex gap-2 mt-5">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-lg text-sm font-medium"
            style={{ background: "#1e2230", color: "#9ca3af", border: "1px solid #2a2e3a" }}
          >
            Batal
          </button>
          <button
            onClick={() => onSave({ name, role, template, photo })}
            className="flex-1 py-2 rounded-lg text-sm font-semibold"
            style={{ background: "linear-gradient(135deg, #0369a1, #0284c7)", color: "#fff" }}
          >
            Simpan Overlay
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Dashboard ────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [list, setList] = useState([]);
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const load = async () => {
    const res = await fetch("http://localhost:3000/lowerthirds");
    const data = await res.json();
    setList(data);
  };

  useEffect(() => { load(); }, []);

  const add = async ({ name, role, template, photo }) => {
    const form = new FormData();
    form.append("name", name);
    form.append("role", role);
    form.append("template", template);
    if (photo) form.append("photo", photo);
    await fetch("http://localhost:3000/lowerthird", { method: "POST", body: form });
    setOpen(false);
    load();
    addToast(`Overlay "${name}" berhasil ditambahkan`, "success");
  };

  const show = async (id) => {
    if (active === id) {
      await fetch("http://localhost:3000/lowerthird/hide", { method: "POST" });
      setActive(null);
    } else {
      await fetch(`http://localhost:3000/lowerthird/show/${id}`, { method: "POST" });
      setActive(id);
    }
  };

  const remove = async () => {
    const item = confirmDelete;
    await fetch(`http://localhost:3000/lowerthird/${item.id}`, { method: "DELETE" });
    setConfirmDelete(null);
    load();
    addToast(`Overlay "${item.name}" dihapus`, "error");
  };

  const templates = { "1": "Classic Bar", "2": "Side Card", "3": "Full Slide" };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0c0e14; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .row-anim { animation: fadeUp 0.3s ease both; }
        .live-dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 8px #22c55e; animation: pulse 1.5s infinite; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
        .show-btn:hover { background: #15803d !important; }
        .hide-btn:hover { background: #374151 !important; }
        .del-btn:hover { background: #7f1d1d !important; }
        .add-main:hover { background: linear-gradient(135deg,#075985,#0369a1) !important; }
        tr:hover td { background: rgba(255,255,255,0.02); }
      `}</style>

      <Toast toasts={toasts} remove={removeToast} />

      {confirmDelete && (
        <ConfirmModal
          item={confirmDelete}
          onConfirm={remove}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      {open && <AddModal onClose={() => setOpen(false)} onSave={add} />}

      <div style={{ fontFamily: "'Segoe UI', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif", minHeight: "100vh", background: "#0c0e14", padding: "32px" }}>
        {/* Header */}
        <div className="flex justify-between items-center" style={{ marginBottom: "28px" }}>
          <div className="flex items-center gap-3">
            <div className="rounded-xl p-2.5" style={{ background: "#0f1829", border: "1px solid #1e3a5f" }}>
              <Monitor size={20} style={{ color: "#38bdf8" }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-white" style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>Lower Third Dashboard</h1>
                <div className="flex items-center gap-1.5 rounded-full px-2 py-0.5" style={{ background: "#0f2e1a", border: "1px solid #166534" }}>
                  <div className="live-dot" />
                  <span style={{ fontSize: "10px", color: "#4ade80", fontWeight: 600, letterSpacing: "0.05em" }}>LIVE</span>
                </div>
              </div>
              <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "2px" }}>
                {list.length} overlay tersimpan{active ? " · 1 sedang tayang" : ""}
              </p>
            </div>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="add-main flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm"
            style={{ background: "linear-gradient(135deg,#0369a1,#0284c7)", color: "#fff", border: "none", cursor: "pointer", transition: "all 0.15s" }}
          >
            <Plus size={16} />
            Tambah Overlay
          </button>
        </div>

        {/* Stats Row */}
        <div className="flex gap-3" style={{ marginBottom: "20px" }}>
          {[
            { label: "Total Overlay", value: list.length, accent: "#38bdf8" },
            { label: "Sedang Tayang", value: active ? 1 : 0, accent: "#4ade80" },
            { label: "Template Dipakai", value: new Set(list.map(i => i.template)).size, accent: "#a78bfa" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl px-4 py-3 flex items-center gap-3" style={{ background: "#12151c", border: "1px solid #1e2230", flex: 1 }}>
              <div className="rounded-lg w-2 self-stretch" style={{ background: s.accent, opacity: 0.6 }} />
              <div>
                <div className="font-bold text-white" style={{ fontSize: "22px", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "#6b7280", marginTop: "3px" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-xl overflow-hidden" style={{ background: "#12151c", border: "1px solid #1e2230" }}>
          <div className="flex items-center gap-2 px-5 py-3.5" style={{ borderBottom: "1px solid #1e2230" }}>
            <Radio size={13} style={{ color: "#6b7280" }} />
            <span style={{ fontSize: "11px", color: "#6b7280", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>Daftar Overlay</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #1e2230" }}>
                {["Nama", "Role", "Template", "Status", "Aksi"].map((h) => (
                  <th key={h} style={{ padding: "10px 20px", textAlign: "left", fontSize: "11px", fontWeight: 600, color: "#4b5563", letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: "48px", textAlign: "center", color: "#374151", fontSize: "14px" }}>
                    Belum ada overlay. Tambahkan overlay pertamamu.
                  </td>
                </tr>
              )}
              {list.map((item, i) => (
                <tr key={item.id} className="row-anim" style={{ animationDelay: `${i * 0.05}s`, borderBottom: "1px solid #1a1e2a", transition: "background 0.1s" }}>
                  <td style={{ padding: "14px 20px" }}>
                    <div className="flex items-center gap-2">
                      {active === item.id && <div className="live-dot" />}
                      <span style={{ fontWeight: 600, color: active === item.id ? "#f0f9ff" : "#e5e7eb", fontSize: "14px" }}>{item.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "14px 20px", fontSize: "13px", color: "#9ca3af" }}>{item.role}</td>
                  <td style={{ padding: "14px 20px" }}>
                    <span className="rounded-md px-2 py-0.5" style={{ background: "#1a1e2a", color: "#a78bfa", fontSize: "11px", fontWeight: 600, fontFamily: "'Courier New', 'Consolas', monospace", border: "1px solid #2e2a4a" }}>
                      T{item.template} · {templates[item.template]}
                    </span>
                  </td>
                  <td style={{ padding: "14px 20px" }}>
                    {active === item.id ? (
                      <span className="flex items-center gap-1.5 rounded-full px-2.5 py-1 w-fit" style={{ background: "#0f2e1a", border: "1px solid #166534" }}>
                        <div className="live-dot" style={{ width: 6, height: 6 }} />
                        <span style={{ fontSize: "11px", color: "#4ade80", fontWeight: 600 }}>ON AIR</span>
                      </span>
                    ) : (
                      <span style={{ fontSize: "11px", color: "#374151", fontWeight: 600 }}>—</span>
                    )}
                  </td>
                  <td style={{ padding: "14px 20px" }}>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => show(item.id)}
                        className={active === item.id ? "hide-btn" : "show-btn"}
                        style={{
                          display: "flex", alignItems: "center", gap: "6px",
                          padding: "6px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: 600,
                          background: active === item.id ? "#1f2937" : "#14532d",
                          color: active === item.id ? "#9ca3af" : "#4ade80",
                          border: `1px solid ${active === item.id ? "#374151" : "#166534"}`,
                          cursor: "pointer", transition: "all 0.15s",
                        }}
                      >
                        {active === item.id ? <><EyeOff size={13} /> Hide</> : <><Eye size={13} /> Show</>}
                      </button>
                      <button
                        onClick={() => setConfirmDelete(item)}
                        className="del-btn"
                        style={{
                          display: "flex", alignItems: "center", justifyContent: "center",
                          width: 32, height: 32, borderRadius: "8px",
                          background: "#1f0e0e", color: "#f87171",
                          border: "1px solid #3b1515", cursor: "pointer", transition: "all 0.15s",
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex justify-end" style={{ marginTop: "16px" }}>
          <span style={{ fontFamily: "'Courier New', 'Consolas', monospace", fontSize: "10px", color: "#374151" }}>
            LOWER THIRD SYSTEM · v1.0
          </span>
        </div>
      </div>
    </>
  );
}