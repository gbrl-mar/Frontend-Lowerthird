export default function GamingMarqueeTicker({ data }) {
  return (
    <div style={{ position: 'absolute', bottom: '0', left: '0', width: '100%' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Rajdhani:wght@400;600&display=swap');
        .g-ticker-wrap { display:flex; align-items:stretch; width:100%; height:40px; overflow:hidden; background:#0a0a0f; border-top:1px solid #00ffcc33; }
        .g-ticker-label { background:linear-gradient(135deg,#00ffcc,#00c9a7); color:#0a0a0f; font-family:'Orbitron',monospace; font-size:10px; font-weight:900; letter-spacing:2px; text-transform:uppercase; padding:0 22px 0 14px; display:flex; align-items:center; gap:6px; flex-shrink:0; clip-path:polygon(0 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,0 100%); }
        .g-live-dot { width:6px; height:6px; border-radius:50%; background:#0a0a0f; animation:blink 1s ease-in-out infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        .g-ticker-body { flex:1; overflow:hidden; display:flex; align-items:center; background:#0d0d18; position:relative; }
        .g-ticker-track { display:flex; align-items:center; white-space:nowrap; animation:gticker 20s linear infinite; }
        .g-ticker-track:hover { animation-play-state:paused; }
        @keyframes gticker { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        .g-item { font-family:'Rajdhani',sans-serif; font-size:13px; font-weight:600; color:#00ffcc; padding:0 8px; text-shadow:0 0 8px #00ffcc66; }
        .g-sep { color:#00ffcc55; font-size:10px; padding:0 8px; }
        .g-end { width:48px; flex-shrink:0; display:flex; align-items:center; justify-content:center; gap:3px; background:#1a1a2e; border-left:1px solid #00ffcc22; }
        .g-bar { width:3px; border-radius:2px; background:#00ffcc; opacity:0.7; animation:eq 0.8s ease-in-out infinite alternate; }
        .g-bar:nth-child(1){height:10px;animation-delay:0s}
        .g-bar:nth-child(2){height:18px;animation-delay:.15s}
        .g-bar:nth-child(3){height:12px;animation-delay:.3s}
        .g-bar:nth-child(4){height:22px;animation-delay:.1s}
        @keyframes eq { from{transform:scaleY(0.3);opacity:.4} to{transform:scaleY(1);opacity:.9} }
      `}</style>
      <div className="g-ticker-wrap">
        <div className="g-ticker-label">
          <div className="g-live-dot" />
        
        </div>
        <div className="g-ticker-body">
          <div className="g-ticker-track">
            {[...Array(1)].map((_, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center' }}>
                {[...Array(10)].map((_, j) => (
                  <span key={j} style={{ display: 'flex', alignItems: 'center' }}>
                    <span className="g-item">{data.name}</span>
                    <span className="g-sep">◈</span>
                    <span className="g-item">{data.role}</span>
                    <span className="g-sep">◈</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
        <div className="g-end">
          <div className="g-bar" /><div className="g-bar" /><div className="g-bar" /><div className="g-bar" />
        </div>
      </div>
    </div>
  );
}

