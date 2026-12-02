export default function ChristmasDecorations() {
  return (
    <>
      <div className="hl-christmas-overlay" aria-hidden="true">
        <span className="hl-snow hl-snow-1">❄</span>
        <span className="hl-snow hl-snow-2">❅</span>
        <span className="hl-snow hl-snow-3">❆</span>
        <span className="hl-snow hl-snow-4">❄</span>
        <span className="hl-snow hl-snow-5">❅</span>
        <span className="hl-snow hl-snow-6">❆</span>
        <span className="hl-snow hl-snow-7">❄</span>
        <span className="hl-snow hl-snow-8">❅</span>
        <span className="hl-snow hl-snow-9">❆</span>
        <span className="hl-snow hl-snow-10">❄</span>
        <span className="hl-snow hl-snow-11">❅</span>
        <span className="hl-snow hl-snow-12">❆</span>
        <span className="hl-christmas-corner hl-christmas-left">✦ ❄ ✦</span>
        <span className="hl-christmas-corner hl-christmas-right">🎄</span>
      </div>

      <style>{`
        .hl-christmas-overlay {
          position: fixed;
          inset: 0;
          z-index: 40;
          overflow: hidden;
          pointer-events: none;
          contain: layout paint;
        }

        .hl-snow {
          position: absolute;
          top: -8vh;
          color: rgba(201, 162, 39, 0.62);
          font-size: 15px;
          line-height: 1;
          text-shadow: 0 1px 5px rgba(201, 162, 39, 0.18);
          animation: hl-snow-fall linear infinite;
          will-change: transform;
        }

        .hl-snow-1 { left: 5%; animation-duration: 17s; animation-delay: -8s; font-size: 12px; }
        .hl-snow-2 { left: 13%; animation-duration: 22s; animation-delay: -14s; font-size: 17px; }
        .hl-snow-3 { left: 24%; animation-duration: 19s; animation-delay: -4s; font-size: 11px; }
        .hl-snow-4 { left: 36%; animation-duration: 24s; animation-delay: -17s; font-size: 14px; }
        .hl-snow-5 { left: 47%; animation-duration: 18s; animation-delay: -10s; font-size: 10px; }
        .hl-snow-6 { left: 58%; animation-duration: 23s; animation-delay: -6s; font-size: 16px; }
        .hl-snow-7 { left: 68%; animation-duration: 20s; animation-delay: -15s; font-size: 12px; }
        .hl-snow-8 { left: 77%; animation-duration: 25s; animation-delay: -3s; font-size: 15px; }
        .hl-snow-9 { left: 86%; animation-duration: 19s; animation-delay: -12s; font-size: 11px; }
        .hl-snow-10 { left: 94%; animation-duration: 22s; animation-delay: -19s; font-size: 14px; }
        .hl-snow-11 { left: 31%; animation-duration: 27s; animation-delay: -21s; font-size: 9px; }
        .hl-snow-12 { left: 72%; animation-duration: 26s; animation-delay: -9s; font-size: 10px; }

        .hl-christmas-corner {
          position: absolute;
          top: 76px;
          opacity: 0.72;
          font-size: 14px;
          letter-spacing: 5px;
          filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.12));
        }

        .hl-christmas-left { left: 12px; }
        .hl-christmas-right {
          right: 12px;
          top: 74px;
          font-size: 19px;
          letter-spacing: 0;
          opacity: 0.78;
        }

        @keyframes hl-snow-fall {
          0% { transform: translate3d(0, -5vh, 0) rotate(0deg); }
          100% { transform: translate3d(28px, 110vh, 0) rotate(220deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hl-snow { animation: none; top: 8vh; opacity: 0.35; }
        }

        @media (max-width: 640px) {
          .hl-snow { font-size: 10px; }
          .hl-christmas-corner { top: 70px; font-size: 11px; }
          .hl-christmas-right { top: 68px; font-size: 16px; }
        }
      `}</style>
    </>
  );
}
