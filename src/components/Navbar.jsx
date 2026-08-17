import { useState } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Testimonial', id: 'testimonial' },
  { name: 'Services', id: 'equipment' },
  { name: 'Contact', id: 'contact' },
];

const Navbar = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate?.(id);
  };

const handleAdminClick = () => {
  onNavigate?.('admin');
};

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{ backgroundColor: 'transparent' }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">

          {/* Logo + Brand Name */}
          <div
            className="flex items-center gap-2 sm:gap-3 cursor-pointer"
            onClick={() => handleClick('home')}
          >
            <div className="w-[50px] h-[50px] sm:w-[92px] sm:h-[93px] rounded-full overflow-hidden flex items-center justify-center flex-shrink-0">
              {!logoError ? (
                <img
                  src="/logo.png"
                  alt="Shanti Audio"
                  className="w-full h-full object-cover"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span style={{ color: '#D71220', fontWeight: 'bold', fontSize: '14px' }}>
                  SA
                </span>
              )}
            </div>

            <span className="block tracking-tight whitespace-nowrap">
              <span
                className="text-[15px] sm:text-[20px] md:text-[32px]"
                style={{ color: '#DC131F', fontFamily: 'Prompt, sans-serif', fontStyle: 'normal', fontWeight: 400, lineHeight: 'normal' }}
              >
                SHANTI
              </span>
              <span
                className="text-[15px] sm:text-[20px] md:text-[32px]"
                style={{ color: '#FFF', fontFamily: 'Prompt, sans-serif', fontStyle: 'normal', fontWeight: 400, lineHeight: 'normal' }}
              >
                AUDIO
              </span>
            </span>
          </div>

          {/* Desktop Nav + Admin button */}
          <div className="hidden md:flex items-center gap-3 md:mr-4 lg:mr-16 xl:mr-24">
            <div
              className="flex items-center rounded-full relative"
              style={{ border: '1px solid #D71220', backgroundColor: 'rgba(0,0,0,0.2)', padding: '6px 8px' }}
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.name}
                    onClick={() => handleClick(link.id)}
                    className="relative rounded-full font-medium transition-colors duration-300"
                    style={{ color: isActive ? '#D71220' : '#FFFFFF', padding: '10px 24px', fontSize: '16px' }}
                    onMouseEnter={(e) => { if (!isActive) e.target.style.color = '#D71220'; }}
                    onMouseLeave={(e) => { if (!isActive) e.target.style.color = '#FFFFFF'; }}
                  >
                    {isActive && (
                      <span
                        className="absolute inset-0 rounded-full transition-all duration-300"
                        style={{ backgroundColor: 'rgba(215, 18, 32, 0.12)' }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Admin button — visually distinct from nav pill (solid, squared, not part of the link group) */}
            <button
              onClick={handleAdminClick}
              className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold uppercase transition-all duration-300"
              style={{
                backgroundColor: '#D71220',
                color: '#FFF',
                letterSpacing: '0.04em',
                border: 'none',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#A70914'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#D71220'; }}
            >
              <ShieldCheck size={16} />
              Admin
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 flex-shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-black/95 backdrop-blur-lg border-t border-shanti-red/20"
        style={{ maxHeight: mobileMenuOpen ? '460px' : '0px', opacity: mobileMenuOpen ? 1 : 0 }}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.name}
                onClick={() => handleClick(link.id)}
                className="block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-all"
                style={{
                  color: isActive ? '#D71220' : 'rgba(255,255,255,0.8)',
                  backgroundColor: isActive ? 'rgba(215, 18, 32, 0.1)' : 'transparent',
                }}
              >
                {link.name}
              </button>
            );
          })}
          <button
            onClick={handleAdminClick}
            className="flex items-center gap-2 w-full text-left px-4 py-3 rounded-lg text-sm font-semibold uppercase mt-2"
            style={{ backgroundColor: '#D71220', color: '#FFF', letterSpacing: '0.04em' }}
          >
            <ShieldCheck size={16} />
            Admin
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;