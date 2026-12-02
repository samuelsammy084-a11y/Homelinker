export default function ChristmasDecorations() {
  return (
    <>
      <div className="hl-christmas-overlay" aria-hidden="true">
        <div className="hl-christmas-garland" />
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
        <span className="hl-bauble hl-bauble-left">✧</span>
        <span className="hl-bauble hl-bauble-right">✧</span>
        <span className="hl-festive-star hl-star-one">✦</span>
        <span className="hl-festive-star hl-star-two">✧</span>
        <span className="hl-festive-star hl-star-three">✦</span>
        <span className="hl-festive-star hl-star-four">✧</span>
        <span className="hl-festive-footer">✦　❄　✦</span>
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

        .hl-christmas-garland {
          position: absolute;
          top: 68px;
          left: 4%;
          width: 92%;
          height: 18px;
          border-top: 1px solid rgba(201, 162, 39, 0.28);
          border-radius: 0 0 50% 50%;
          opacity: 0.8;
        }

        .hl-christmas-garland::before {
          content: "✦　·　✧　·　✦　·　✧　·　✦　·　✧　·　✦　·　✧　·　✦";
          position: absolute;
          top: -9px;
          left: 0;
          width: 100%;
          color: rgba(201, 162, 39, 0.72);
          font-size: 11px;
          letter-spacing: clamp(2px, 1.2vw, 14px);
          text-align: center;
          white-space: nowrap;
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
          top: 88px;
          opacity: 0.78;
          color: #C9A227;
          font-size: 14px;
          letter-spacing: 5px;
          filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.12));
        }

        .hl-christmas-left { left: 12px; }
        .hl-christmas-right {
          right: 12px;
          top: 84px;
          font-size: 19px;
          letter-spacing: 0;
          opacity: 0.85;
        }

        .hl-bauble {
          position: absolute;
          top: 112px;
          color: rgba(201, 162, 39, 0.62);
          font-size: 26px;
          animation: hl-bauble-sway 5s ease-in-out infinite;
          transform-origin: top center;
        }

        .hl-bauble-left { left: 7%; }
        .hl-bauble-right { right: 7%; animation-delay: -2.5s; }

        .hl-festive-star {
          position: absolute;
          color: rgba(201, 162, 39, 0.52);
          text-shadow: 0 1px 8px rgba(201, 162, 39, 0.2);
          animation: hl-twinkle 3.5s ease-in-out infinite;
        }

        .hl-star-one { top: 28%; left: 3%; font-size: 16px; }
        .hl-star-two { top: 42%; right: 4%; font-size: 20px; animation-delay: -1s; }
        .hl-star-three { bottom: 22%; left: 6%; font-size: 12px; animation-delay: -2s; }
        .hl-star-four { bottom: 16%; right: 8%; font-size: 15px; animation-delay: -0.5s; }

        .hl-festive-footer {
          position: absolute;
          bottom: 18px;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(201, 162, 39, 0.38);
          font-size: 13px;
          letter-spacing: 4px;
          white-space: nowrap;
        }

        @keyframes hl-snow-fall {
          0% { transform: translate3d(0, -5vh, 0) rotate(0deg); }
          100% { transform: translate3d(28px, 110vh, 0) rotate(220deg); }
        }

        @keyframes hl-bauble-sway {
          0%, 100% { transform: rotate(-7deg); }
          50% { transform: rotate(7deg); }
        }

        @keyframes hl-twinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.85); }
          50% { opacity: 0.85; transform: scale(1.15); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hl-snow, .hl-bauble, .hl-festive-star { animation: none; }
          .hl-snow { top: 8vh; opacity: 0.35; }
        }

        @media (max-width: 640px) {
          .hl-christmas-garland { top: 64px; left: 2%; width: 96%; }
          .hl-christmas-garland::before { font-size: 9px; letter-spacing: 2px; }
          .hl-snow { font-size: 10px; }
          .hl-christmas-corner { top: 82px; font-size: 11px; }
          .hl-christmas-right { top: 78px; font-size: 16px; }
          .hl-bauble { top: 105px; font-size: 20px; }
          .hl-festive-footer { bottom: 10px; font-size: 11px; }
          .hl-star-two, .hl-star-three { display: none; }
        }
      `}</style>
    </>
  );
}
