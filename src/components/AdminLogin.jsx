import { useState } from "react";
import { ArrowLeft, ShieldCheck, Eye, EyeOff } from "lucide-react";

const ADMIN_USERNAME = "Admin";
const ADMIN_PASSWORD = "Admin123";

const AdminLogin = ({ onSuccess, onBack }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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
      {/* Ambient background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(215,18,32,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="w-full max-w-[420px] relative z-10">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 mb-8 text-sm transition-colors duration-300"
          style={{ color: 'rgba(255,255,255,0.45)' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#D71220'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; }}
        >
          <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Home
        </button>

        <div
          className="rounded-2xl p-6 sm:p-10 transition-all duration-300"
          style={{
            backgroundColor: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                backgroundColor: 'rgba(215,18,32,0.1)',
                border: '1px solid rgba(215,18,32,0.25)',
              }}
            >
              <ShieldCheck size={24} color="#D71220" />
            </div>
            <div>
              <h1
                className="text-lg sm:text-xl font-semibold tracking-tight"
                style={{ color: '#FFF', fontFamily: 'Montserrat, sans-serif' }}
              >
                Admin Login
              </h1>
              <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}>
                Sign in to manage events
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                className="block text-xs sm:text-sm font-medium mb-2"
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
                className="w-full rounded-xl px-4 py-3 text-sm sm:text-base outline-none transition-all duration-300"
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
                className="block text-xs sm:text-sm font-medium mb-2"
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
                  className="w-full rounded-xl px-4 py-3 pr-12 text-sm sm:text-base outline-none transition-all duration-300"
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                className="rounded-lg px-4 py-3 text-xs sm:text-sm"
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
              className="w-full rounded-xl py-3.5 text-sm sm:text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2"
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

          <div className="mt-6 text-center">
            <p className="text-[11px] sm:text-xs" style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Inter, sans-serif' }}>
              Protected area. Authorized personnel only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;