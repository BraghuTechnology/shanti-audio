import { useState, useEffect } from 'react';

const SoundWaveImage = ({ flip = false }) => (
  <div className="hidden sm:block flex-shrink-0">
    <img
      src="/soundwave.png"
      alt="sound wave"
      className="w-[150px] md:w-[297px] h-[35px] md:h-[65px]"
      style={{ objectFit: 'contain', transform: flip ? 'scaleX(-1)' : 'none' }}
      onError={(e) => { e.target.style.display = 'none'; }}
    />
  </div>
);

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // slight delay so the preloader has already faded before hero animates in
    const t = setTimeout(() => setLoaded(true), 1700);
    return () => clearTimeout(t);
  }, []);

  const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';

  const fadeStyle = (delayMs) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'translateY(0)' : 'translateY(16px)',
    transition: `opacity 0.8s ${easing} ${delayMs}ms, transform 0.8s ${easing} ${delayMs}ms`,
  });

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden min-h-screen lg:h-[1024px]"
    >
      {/* Background Video — subtle Ken Burns zoom on load, same treatment the image had */}
      <video
        className="absolute inset-0 w-full h-full"
        style={{
          objectFit: 'cover',
          objectPosition: 'center',
          transform: loaded ? 'scale(1)' : 'scale(1.06)',
          transition: 'transform 6s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        src="/hero-video.mp4"
        poster="/hero-video-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 60%, transparent 100%)' }}
      />

      {/* Bottom fade to black */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)' }}
      />

      {/* Hero Content — badge + heading sit in normal flow near the top */}
      <div className="relative z-10">
        <div
          className="w-full px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 md:pt-40 lg:pt-[200px] xl:pt-[280px]"
          style={{ maxWidth: '1440px', margin: '0 auto' }}
        >
          {/* Badge */}
          <div
            className="inline-flex items-center px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full mb-6 sm:mb-10 max-w-full whitespace-normal sm:whitespace-nowrap"
            style={{
              backgroundColor: 'rgba(215, 18, 32, 0.15)',
              border: '1px solid rgba(215, 18, 32, 0.4)',
              ...fadeStyle(0),
            }}
          >
            <span
              className="text-[11px] sm:text-base md:text-[20px]"
              style={{
                color: '#D71220',
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 400,
                lineHeight: 'normal',
                textTransform: 'capitalize',
              }}
            >
              Professional Audio Solutions
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-[26px] sm:text-[48px] md:text-[75px] max-w-full"
            style={{
              color: '#FFF',
              fontFamily: '"Climate Crisis", cursive',
              fontStyle: 'normal',
              fontWeight: 400,
              lineHeight: '1.05',
              textTransform: 'uppercase',
              margin: 0,
              wordBreak: 'break-word',
              ...fadeStyle(150),
            }}
          >
            Sound That
            <span
              className="block text-[34px] sm:text-[60px] md:text-[96px]"
              style={{
                fontFamily: '"Climate Crisis", cursive',
                fontStyle: 'normal',
                fontWeight: 400,
                lineHeight: '1.05',
                textTransform: 'uppercase',
                background: 'linear-gradient(91deg, #FC1215 1.47%, #A70914 98.89%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginTop: '4px',
              }}
            >
              Connects
            </span>
          </h1>
        </div>
      </div>

      {/* Tagline Section — pinned to the true bottom of the hero, independent of
          how tall the badge/heading content above is (fixes it collapsing up
          right under the heading on mobile) */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 w-full"
        style={{ backgroundColor: 'rgba(26, 5, 5, 0.85)', backdropFilter: 'blur(4px)', ...fadeStyle(300) }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-10">
            <SoundWaveImage />

            <div className="text-center flex-shrink-0" style={{ width: '100%', maxWidth: '535px' }}>
              <p
                className="text-base sm:text-lg md:text-[32px]"
                style={{ color: '#FFF', fontFamily: 'Prompt, sans-serif', fontStyle: 'normal', fontWeight: 400, lineHeight: 'normal' }}
              >
                We Don&apos;t Just Deliver Sound
              </p>
              <p
                className="mt-1 text-lg sm:text-xl md:text-[36px]"
                style={{ color: '#BB0F1A', fontFamily: 'Prompt, sans-serif', fontStyle: 'normal', fontWeight: 600, lineHeight: 'normal' }}
              >
                WE CREATE AN EXPERIENCE.
              </p>
            </div>

            <SoundWaveImage flip />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;