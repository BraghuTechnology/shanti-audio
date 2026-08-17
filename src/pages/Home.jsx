import { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import Services from '../components/Services';
import Preloader from '../components/Preloader';
import AdminPanel from '../components/AdminPanel';
import AdminLogin from '../components/AdminLogin';
import InfiniteCarousel from '../components/InfiniteCarousel';
import Footer from '../components/Footer';

const Home = () => {
  const [activeView, setActiveView] = useState('home');
  const [isAdminAuthed, setIsAdminAuthed] = useState(false);

  const handleNavigate = (id) => {
    if (id === 'admin') {
      setActiveView('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (id === 'home' || id === 'equipment') {
      setActiveView(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (['about', 'testimonial', 'contact'].includes(id)) {
      if (activeView !== 'home') {
        setActiveView('home');
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminAuthed(true);
  };

  const handleBackFromAdmin = () => {
    setActiveView('home');
    setIsAdminAuthed(false); // ← CRITICAL: reset so login shows next time
  };

  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      <Preloader />
      {activeView === 'admin' ? (
        isAdminAuthed ? (
          <AdminPanel />
        ) : (
          <AdminLogin onSuccess={handleAdminLoginSuccess} onBack={handleBackFromAdmin} />
        )
      ) : (
        <>
          <Navbar activeSection={activeView} onNavigate={handleNavigate} />
          {activeView === 'home' && (
            <>
              <HeroSection />
              <InfiniteCarousel />
            </>
          )}
          {activeView === 'equipment' && <Services />}
        </>
      )}
      <Footer />
    </div>
  );
};

export default Home;