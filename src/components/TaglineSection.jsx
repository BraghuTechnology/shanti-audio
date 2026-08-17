const TaglineSection = () => {
  return (
    <section 
      className="relative py-10 sm:py-14 md:py-16 overflow-hidden"
      style={{ backgroundColor: '#1a0505' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-10">
          
          {/* Left Sound Wave Image */}
          <SoundWaveImage />

          {/* Text Content */}
          <div className="text-center flex-shrink-0" style={{ width: '100%', maxWidth: '535px' }}>
            <p 
              className="text-base sm:text-lg md:text-[32px]"
              style={{
                color: '#FFF',
                fontFamily: 'Prompt, sans-serif',
                fontStyle: 'normal',
                fontWeight: 400,
                lineHeight: 'normal',
              }}
            >
              We Don&apos;t Just Deliver Sound
            </p>
            <p 
              className="mt-1 text-lg sm:text-xl md:text-[36px]"
              style={{
                color: '#BB0F1A',
                fontFamily: 'Prompt, sans-serif',
                fontStyle: 'normal',
                fontWeight: 600,
                lineHeight: 'normal',
              }}
            >
              We Create An Experience.
            </p>
          </div>

          {/* Right Sound Wave Image */}
          <SoundWaveImage />
        </div>
      </div>
    </section>
  );
};

const SoundWaveImage = () => {
  return (
    <div className="hidden sm:block flex-shrink-0">
      <img 
        src="/soundwave.png" 
        alt="sound wave"
        style={{ 
          width: '297px',
          height: '65px',
          objectFit: 'contain',
        }}
        onError={(e) => {
          e.target.style.display = 'none';
        }}
      />
    </div>
  );
};

export default TaglineSection;