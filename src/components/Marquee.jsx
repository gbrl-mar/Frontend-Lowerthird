export default function MarqueeTicker({ data }) {
  return (
    <div style={{ position: 'absolute', bottom: '0', left: '0', width: '100%' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600&family=Syne:wght@700&display=swap');

        .ticker-wrap {
          display: flex;
          align-items: stretch;
          width: 100%;
          height: 36px;
          overflow: hidden;
        }

        .ticker-label {
          background: #FACC15;
          color: #1E3A8A;
          font-family: 'Syne', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 0 16px;
          display: flex;
          align-items: center;
          flex-shrink: 0;
          white-space: nowrap;
          z-index: 2;
        }

        .ticker-body {
          background: #1E3A8A;
          flex: 1;
          overflow: hidden;
          display: flex;
          align-items: center;
          position: relative;
        }

        .ticker-track {
          display: flex;
          align-items: center;
          white-space: nowrap;
          animation: ticker 20s linear infinite;
        }

        .ticker-track:hover {
          animation-play-state: paused;
        }

        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        .ticker-item {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: #FFFFFF;
          padding: 0 8px;
        }

        .ticker-dot {
          color: #FACC15;
          font-size: 16px;
          padding: 0 8px;
          flex-shrink: 0;
        }

        .ticker-end {
          background: #FFFFFF;
          width: 8px;
          flex-shrink: 0;
        }
      `}</style>

      <div className="ticker-wrap">
        <div className="ticker-label">● LIVE</div>
        <div className="ticker-body">
          <div className="ticker-track">
            {[...Array(2)].map((_, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <span className="ticker-item">{data.name}</span>
                <span className="ticker-dot">◆</span>
              </span>
            ))}
          </div>
        </div>
        <div className="ticker-end" />
      </div>
    </div>
  );
}