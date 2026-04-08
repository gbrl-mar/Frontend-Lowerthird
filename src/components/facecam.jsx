export default function GamingFacecamFrame({ data }) {
  return (
    <div style={{ position: 'relative', width: '260px', height: '260px' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Rajdhani:wght@600;700&display=swap');
        .fc-feed { width:100%; height:100%; background:#111120; position:relative; overflow:hidden; clip-path:polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%); }
        .fc-scanlines { position:absolute; inset:0; background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,255,204,0.018) 3px,rgba(0,255,204,0.018) 4px); pointer-events:none; z-index:1; }
        .fc-sweep { position:absolute; inset:0; background:linear-gradient(180deg,transparent 0%,#00ffcc08 50%,transparent 100%); animation:sweep 3s ease-in-out infinite; pointer-events:none; z-index:2; }
        @keyframes sweep { 0%{transform:translateY(-100%);opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{transform:translateY(100%);opacity:0} }
        .fc-nametag { position:absolute; bottom:0; left:0; right:0; background:linear-gradient(to top,#0a0a0fee,#0a0a0f88,transparent); padding:18px 10px 8px; z-index:8; display:flex; align-items:flex-end; justify-content:space-between; }
        .fc-name { font-family:'Orbitron',monospace; font-size:11px; font-weight:900; color:#00ffcc; letter-spacing:2px; text-transform:uppercase; text-shadow:0 0 10px #00ffccaa; }
        .fc-status { display:flex; align-items:center; gap:5px; font-family:'Rajdhani',sans-serif; font-size:11px; font-weight:700; color:#ff4d6d; letter-spacing:1px; }
        .fc-dot { width:5px; height:5px; border-radius:50%; background:#ff4d6d; box-shadow:0 0 6px #ff4d6d; animation:blink 1s ease-in-out infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        .fc-corner { position:absolute; width:28px; height:28px; z-index:10; }
        .fc-corner::before,.fc-corner::after { content:''; position:absolute; background:#00ffcc; box-shadow:0 0 6px #00ffccaa,0 0 12px #00ffcc55; }
        .fc-corner::before { width:100%; height:3px; top:0; left:0; }
        .fc-corner::after  { width:3px; height:100%; top:0; left:0; }
        .fc-tl { top:0; left:0; }
        .fc-tr { top:0; right:0; transform:scaleX(-1); }
        .fc-bl { bottom:0; left:0; transform:scaleY(-1); }
        .fc-br { bottom:0; right:0; transform:scale(-1); }
        .fc-hud { position:absolute; top:-28px; left:0; right:0; display:flex; align-items:center; justify-content:space-between; }
        .fc-hud-label { font-family:'Rajdhani',sans-serif; font-size:10px; font-weight:700; color:#00ffcc99; letter-spacing:2px; text-transform:uppercase; }
        .fc-bars { display:flex; align-items:flex-end; gap:2px; }
        .fc-bar { width:3px; border-radius:1px; background:#00ffcc; opacity:.5; animation:eq 0.8s ease-in-out infinite alternate; }
        .fc-bar:nth-child(1){height:6px;animation-delay:0s} .fc-bar:nth-child(2){height:10px;animation-delay:.15s} .fc-bar:nth-child(3){height:7px;animation-delay:.3s} .fc-bar:nth-child(4){height:12px;animation-delay:.1s} .fc-bar:nth-child(5){height:8px;animation-delay:.25s}
        @keyframes eq { from{transform:scaleY(0.3);opacity:.3} to{transform:scaleY(1);opacity:.7} }
        .fc-border { position:absolute; inset:0; border:1px solid #00ffcc33; pointer-events:none; z-index:5; }
        .fc-line-t { position:absolute; top:0; left:28px; right:28px; height:1px; background:linear-gradient(to right,transparent,#00ffcc66,transparent); z-index:6; }
        .fc-line-b { position:absolute; bottom:0; left:28px; right:28px; height:1px; background:linear-gradient(to right,transparent,#00ffcc66,transparent); z-index:6; }
        .fc-cut { position:absolute; top:0; right:0; width:24px; height:24px; z-index:9; overflow:hidden; }
        .fc-cut::before { content:''; position:absolute; top:14px; right:-2px; width:28px; height:2px; background:#00ffcc; box-shadow:0 0 6px #00ffccaa; transform:rotate(-45deg); transform-origin:right center; }
      `}</style>

      {/* HUD top */}
      <div className="fc-hud">
        <span className="fc-hud-label">CAM_01</span>
        <div className="fc-bars">
          {[...Array(5)].map((_, i) => <div key={i} className="fc-bar" />)}
        </div>
      </div>

      {/* Camera feed */}
      <div className="fc-feed">
        <div className="fc-scanlines" />
        <div className="fc-sweep" />
        <div className="fc-nametag">
          <span className="fc-name">{data.name}</span>
          <span className="fc-status"><div className="fc-dot" />LIVE</span>
        </div>
      </div>

      {/* Frame deco */}
      <div className="fc-border" />
      <div className="fc-line-t" />
      <div className="fc-line-b" />
      <div className="fc-corner fc-tl" />
      <div className="fc-corner fc-tr" />
      <div className="fc-corner fc-bl" />
      <div className="fc-corner fc-br" />
      <div className="fc-cut" />
    </div>
  );
}