import { useState } from "react";
import { ArrowLeft, ShieldCheck, Eye, EyeOff } from "lucide-react";

const ADMIN_USERNAME = "Admin";
const ADMIN_PASSWORD = "Admin123";

// Deterministic particle positions/timings — purely decorative, stable across renders.
const buildParticles = (count) =>
  Array.from({ length: count }, (_, i) => {
    const left = (i * 37) % 100;
    const size = 2 + ((i * 13) % 3);
    const duration = 8 + ((i * 7) % 10);
    const delay = (i * 0.6) % 8;
    const drift = ((i * 23) % 40) - 20;
    return { left, size, duration, delay, drift };
  });

const AdminLogin = ({ onSuccess, onBack }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const particles = buildParticles(28);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        setError("");
        onSuccess();
      } else {
        setError("Incorrect username or password.");
        setIsLoading(false);
      }
    }, 400);
  };

  return (
    <div
      className="min-h-screen text-white flex items-center justify-center p-4 sm:p-6 relative overflow-hidden"
      style={{ backgroundColor: '#050505' }}
    >
      {/* Ambient background glow — original */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(215,18,32,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* ===== Decorative animated background ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* drifting accent orbs */}
        <div
          className="absolute rounded-full"
          style={{
            width: '380px',
            height: '380px',
            top: '-120px',
            right: '-100px',
            background: 'radial-gradient(circle, rgba(252,18,21,0.14) 0%, transparent 70%)',
            filter: 'blur(50px)',
            animation: 'al-drift1 12s ease-in-out infinite',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: '320px',
            height: '320px',
            bottom: '-100px',
            left: '-100px',
            background: 'radial-gradient(circle, rgba(167,9,20,0.12) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animation: 'al-drift2 16s ease-in-out infinite',
          }}
        />

        {/* faint grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* floating particles — drift upward and sideways, fading in/out */}
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              bottom: '-10px',
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: i % 3 === 0 ? '#FC1215' : 'rgba(255,255,255,0.4)',
              opacity: 0,
              '--drift': `${p.drift}px`,
              animation: `al-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}

        {/* drifting waveform line, upper portion */}
        <svg
          className="absolute top-[12%] left-0 w-[200%] h-[70px]"
          viewBox="0 0 1600 70"
          preserveAspectRatio="none"
          style={{ animation: 'al-waveScroll 24s linear infinite', opacity: 0.12 }}
        >
          <path
            d="M0,35 Q40,10 80,35 T160,35 Q200,60 240,35 T320,35 Q360,15 400,35 T480,35 Q520,55 560,35 T640,35 Q680,12 720,35 T800,35 Q840,58 880,35 T960,35 Q1000,14 1040,35 T1120,35 Q1160,56 1200,35 T1280,35 Q1320,13 1360,35 T1440,35 Q1480,57 1520,35 T1600,35"
            fill="none"
            stroke="#D71220"
            strokeWidth="2"
          />
        </svg>

        {/* second waveform line, lower portion, opposite drift */}
        <svg
          className="absolute bottom-[10%] left-0 w-[200%] h-[60px]"
          viewBox="0 0 1600 60"
          preserveAspectRatio="none"
          style={{ animation: 'al-waveScrollReverse 30s linear infinite', opacity: 0.09 }}
        >
          <path
            d="M0,30 Q40,5 80,30 T160,30 Q200,55 240,30 T320,30 Q360,8 400,30 T480,30 Q520,52 560,30 T640,30 Q680,10 720,30 T800,30 Q840,50 880,30 T960,30 Q1000,9 1040,30 T1120,30 Q1160,51 1200,30 T1280,30 Q1320,7 1360,30 T1440,30 Q1480,53 1520,30 T1600,30"
            fill="none"
            stroke="#FC1215"
            strokeWidth="2"
          />
        </svg>
      </div>

      <style>{`
        @keyframes al-drift1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-30px, 25px); }
        }
        @keyframes al-drift2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(25px, -20px); }
        }
        @keyframes al-float {
          0%   { transform: translate(0, 0); opacity: 0; }
          10%  { opacity: 0.6; }
          90%  { opacity: 0.3; }
          100% { transform: translate(var(--drift), -110vh); opacity: 0; }
        }
        @keyframes al-waveScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes al-waveScrollReverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @keyframes al-radarPing {
          0%   { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.8); opacity: 0; }
        }
      `}</style>

      <div className="w-full max-w-[420px] relative z-10">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 mb-6 sm:mb-8 text-sm transition-colors duration-300"
          style={{ color: 'rgba(255,255,255,0.45)' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#D71220'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; }}
        >
          <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Home
        </button>

        <div
          className="rounded-2xl p-5 sm:p-10 transition-all duration-300"
          style={{
            backgroundColor: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div
              className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                backgroundColor: 'rgba(215,18,32,0.1)',
                border: '1px solid rgba(215,18,32,0.25)',
              }}
            >
              {/* radar pulse rings around the icon */}
              <span
                className="absolute inset-0 rounded-xl"
                style={{ border: '1px solid rgba(215,18,32,0.5)', animation: 'al-radarPing 2.4s ease-out infinite' }}
              />
              <span
                className="absolute inset-0 rounded-xl"
                style={{ border: '1px solid rgba(215,18,32,0.5)', animation: 'al-radarPing 2.4s ease-out 1.2s infinite' }}
              />
              <ShieldCheck size={22} color="#D71220" className="sm:hidden relative z-10" />
              <ShieldCheck size={24} color="#D71220" className="hidden sm:block relative z-10" />
            </div>
            <div className="min-w-0">
              <h1
                className="text-base sm:text-xl font-semibold tracking-tight truncate"
                style={{ color: '#FFF', fontFamily: 'Montserrat, sans-serif' }}
              >
                Admin Login
              </h1>
              <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}>
                Sign in to manage events
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div>
              <label
                className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2"
                style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif' }}
              >
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                autoFocus
                className="w-full rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base outline-none transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#FFF',
                  fontFamily: 'Inter, sans-serif',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(215,18,32,0.5)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; }}
              />
            </div>

            <div>
              <label
                className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2"
                style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif' }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 pr-11 sm:pr-12 text-sm sm:text-base outline-none transition-all duration-300"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#FFF',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(215,18,32,0.5)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                className="rounded-lg px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm"
                style={{
                  backgroundColor: 'rgba(215,18,32,0.1)',
                  border: '1px solid rgba(215,18,32,0.25)',
                  color: '#FF4D4D',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl py-3 sm:py-3.5 text-sm sm:text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              style={{
                backgroundColor: isLoading ? 'rgba(215,18,32,0.5)' : '#D71220',
                color: '#FFF',
                fontFamily: 'Montserrat, sans-serif',
                letterSpacing: '0.04em',
                border: 'none',
                cursor: isLoading ? 'wait' : 'pointer',
                boxShadow: isLoading ? 'none' : '0 4px 24px rgba(215,18,32,0.25)',
              }}
              onMouseEnter={(e) => { if (!isLoading) e.currentTarget.style.backgroundColor = '#A70914'; }}
              onMouseLeave={(e) => { if (!isLoading) e.currentTarget.style.backgroundColor = '#D71220'; }}
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-5 sm:mt-6 text-center">
            <p className="text-[10px] sm:text-xs" style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Inter, sans-serif' }}>
              Protected area. Authorized personnel only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;