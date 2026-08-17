import { useState, useEffect, useMemo } from 'react';

// Deterministic pseudo-random bar heights so the strip reads like a real EQ
// (varied, not uniform) but stays stable across renders — same formula used
// on the Equipment section background.
const buildEqBars = (count, seedOffset = 0) =>
  Array.from({ length: count }, (_, i) => {
    const wave =
      Math.sin((i + seedOffset) * 0.55) * 0.5 +
      Math.sin((i + seedOffset) * 1.7) * 0.25 +
      0.5;
    const heightPct = 18 + Math.abs(wave) * 82; // 18% - 100%
    const duration = 0.5 + ((i * 37 + seedOffset) % 9) * 0.09; // pulse speed
    const delay = ((i * 13 + seedOffset) % 10) * 0.05; // pulse offset
    return { heightPct, duration, delay };
  });

// A strip that expands outward from the center to both edges, holds, then
// fades away — finishes right as the preloader itself starts to fade.
const EqualizerStrip = ({ position, bars, opacity = 0.55, revealDelay = 0.1 }) => (
  <div
    className="absolute left-0 right-0 flex items-end justify-between px-3 sm:px-8 pointer-events-none"
    style={{
      [position]: '16%',
      height: '46px',
      opacity: 0,
      transformOrigin: 'center',
      maskImage: 'linear-gradient(90deg, transparent 0%, black 15%, black 85%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 15%, black 85%, transparent 100%)',
      animation: `stripReveal 1.6s ease ${revealDelay}s forwards`,
    }}
  >
    {bars.map((bar, i) => (
      <span
        key={i}
        style={{
          flex: '1 1 auto',
          maxWidth: '5px',
          minWidth: '2px',
          marginLeft: i === 0 ? 0 : '2px',
          height: `${bar.heightPct}%`,
          background: 'linear-gradient(180deg, #FC1215 0%, #A70914 100%)',
          borderRadius: '2px',
          opacity,
          transformOrigin: 'bottom',
          animation: `eqBar ${bar.duration}s ease-in-out ${bar.delay}s infinite`,
        }}
      />
    ))}
  </div>
);

const Preloader = () => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  const bottomStripBars = useMemo(() => buildEqBars(34, 17), []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const fadeTimer = setTimeout(() => setFading(true), 1700);
    const removeTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = '';
    }, 2300);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = '';
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
      style={{
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      {/* Bottom equalizer strip only — expands out from center, holds, then disappears */}
      <EqualizerStrip position="bottom" bars={bottomStripBars} opacity={0.55} revealDelay={0.2} />

      {/* Soft glow pulsing behind the logo — fills the space the removed top strip left,
          reinforces the "live audio" feel without adding visual clutter */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '260px',
          height: '260px',
          background: 'radial-gradient(circle, rgba(252,18,21,0.35) 0%, transparent 70%)',
          filter: 'blur(20px)',
          animation: 'glowPulse 1.6s ease-in-out infinite',
        }}
      />

      {/* Logo — continuous spin the whole time preloader is visible */}
      <div style={{ marginBottom: '28px', position: 'relative' }}>
        <div
          className="w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] rounded-full overflow-hidden"
          style={{
            animation: 'logoSpin 1.4s linear infinite',
          }}
        >
          <img
            src="/logo.png"
            alt="Shanti Audio"
            className="w-full h-full object-cover"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>
      </div>

      <p
        className="text-[26px] sm:text-[38px] tracking-tight"
        style={{
          fontFamily: 'Prompt, sans-serif',
          fontWeight: 400,
          opacity: 0,
          animation: 'textFadeUp 0.6s ease 0.5s forwards',
        }}
      >
        <span style={{ color: '#DC131F' }}>SHANTI</span>
        <span style={{ color: '#FFF' }}>AUDIO</span>
      </p>

      <p
        className="mt-3 text-[10px] sm:text-xs uppercase"
        style={{
          color: 'rgba(255,255,255,0.4)',
          fontFamily: 'Montserrat, sans-serif',
          letterSpacing: '0.35em',
          opacity: 0,
          animation: 'textFadeUp 0.6s ease 0.65s forwards',
        }}
      >
        Loading Experience
      </p>

      <style>{`
        @keyframes logoSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes eqBar {
          0%, 100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.12); }
        }
        @keyframes textFadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes stripReveal {
          0%   { transform: scaleX(0);   opacity: 0; }
          14%  { transform: scaleX(0.15); opacity: 1; }
          45%  { transform: scaleX(1);   opacity: 1; }
          68%  { transform: scaleX(1);   opacity: 1; }
          100% { transform: scaleX(1);   opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Preloader;