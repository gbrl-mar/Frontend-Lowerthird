export default function TemplateOne({ data }) {
  return (
    <div className="absolute bottom-12 left-10" style={{
      position: 'absolute',
      bottom: '48px',
      left: '40px',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600&display=swap');

        .lower-third {
          position: relative;
          display: flex;
          align-items: center;
          width: 520px;
          background: linear-gradient(135deg, #0a1f5c 0%, #1a3a9e 60%, #1e4fd8 100%);
          overflow: hidden;
          box-shadow: 0 8px 40px rgba(10, 31, 92, 0.6), 0 2px 8px rgba(0,0,0,0.3);
          clip-path: polygon(0 0, 97% 0, 100% 100%, 0% 100%);
          animation: slideIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes slideIn {
          from { transform: translateX(-100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }

        .lower-third::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: repeating-linear-gradient(
            90deg,
            transparent,
            transparent 30px,
            rgba(255,255,255,0.03) 30px,
            rgba(255,255,255,0.03) 31px
          );
          pointer-events: none;
        }

        .accent-bar {
          width: 6px;
          height: 100%;
          background: linear-gradient(180deg, #facc15, #fde68a, #facc15);
          flex-shrink: 0;
          box-shadow: 0 0 12px #facc1588;
        }

        .photo-ring {
          position: relative;
          margin: 14px 14px 14px 18px;
          flex-shrink: 0;
        }

        .photo-ring::before {
          content: '';
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          background: conic-gradient(#facc15, #fde68a, #facc15, #ca8a04, #facc15);
          animation: spinRing 4s linear infinite;
        }

        @keyframes spinRing {
          to { transform: rotate(360deg); }
        }

        .photo-ring img {
          position: relative;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          border: 2px solid #0a1f5c;
          object-fit: cover;
          display: block;
        }

        .text-block {
          flex: 1;
          padding: 14px 20px 14px 4px;
        }

        .name-text {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 22px;
          letter-spacing: 2px;
          color: #ffffff;
          line-height: 1;
          text-shadow: 0 0 20px rgba(250,204,21,0.3);
        }

        .divider {
          width: 40px;
          height: 2px;
          background: linear-gradient(90deg, #facc15, transparent);
          margin: 5px 0;
        }

        .role-text {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.65);
        }

        .corner-accent {
          position: absolute;
          top: 0; right: 0;
          width: 0; height: 0;
          border-style: solid;
          border-width: 0 28px 28px 0;
          border-color: transparent #facc15 transparent transparent;
        }

        .dot-badge {
          position: absolute;
          bottom: 8px;
          right: 28px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #facc15;
          box-shadow: 0 0 6px #facc15;
          animation: pulse 1.5s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.7); }
        }
      `}</style>

      <div className="lower-third">
        <div className="accent-bar" />
        <div className="photo-ring">
          <img
            src={`http://localhost:3000/uploads/${data.photo}`}
            alt="Profile"
          />
        </div>
        <div className="text-block">
          <div className="name-text">{data.name}</div>
          <div className="divider" />
          <div className="role-text">{data.role}</div>
        </div>
        <div className="corner-accent" />
        <div className="dot-badge" />
      </div>
    </div>
  );
}