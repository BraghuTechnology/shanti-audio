import { useState, useEffect, useRef, useMemo } from 'react';
import { Search, ArrowUpRight, ArrowLeft, Camera } from 'lucide-react';

// NOTE: image paths point directly to /images/<file> — copy the contents of
// the provided equipment-images.zip into your public/images/ folder.
const IMG = (file) => `/images/${file}`;

const equipmentData = [
  {
    id: 'microphones',
    title: 'Microphones',
    description:
      'Microphones are essential devices that convert sound into electrical signals, playing a key role in live sound, broadcasting, and communication.',
    thumbnail: '/images/microphones.jpg',
    groups: [
      {
        subtitle: null,
        items: [
          { name: 'SHURE SM58', image: IMG('shure-sm58.jpg') },
          { name: 'SHURE SM57', image: IMG('shure-sm57.jpg') },
          { name: 'SHURE BETA 58A', image: IMG('shure-beta58a.jpg') },
          { name: 'SHURE BETA 87A', image: IMG('shure-beta87a.jpg') },
          { name: 'SHURE SM81-LC', image: IMG('shure-sm81-lc.jpg') },
        ],
      },
      {
        subtitle: 'CORDLESS',
        items: [
          { name: 'SHURE SLX4', image: IMG('shure-slx4.jpg') },
        ],
      },
      {
        subtitle: 'COLLAR / HEADON MIC',
        items: [
          { name: 'MIPRO ACT-717B', image: IMG('mipro-act-717b.jpg') },
        ],
      },
      {
        subtitle: 'PODIUM MIC',
        items: [
          { name: 'SENNHEISER MKE 133B', image: null },
          { name: 'SENNHEISER MZH 3062 GOOSENECK', image: IMG('sennheiser-mzh3062-gooseneck.jpg') },
        ],
      },
      {
        subtitle: 'DRUM KIT (SHURE PG SERIES)',
        items: [
          { name: 'SHURE PG81 (x2)', image: IMG('shure-pg81.jpg') },
          { name: 'SHURE PG52', image: IMG('shure-pg52.jpg') },
          { name: 'SHURE PG56 (x3)', image: IMG('shure-pg56.jpg') },
        ],
      },
    ],
  },
  {
    id: 'monitors',
    title: 'Monitors',
    description:
      'A monitor is a display screen or stage speaker used as an output device, enabling users and performers to see or hear exactly what they need.',
    thumbnail: IMG('qsc-k12.jpg'),
    groups: [
      {
        subtitle: null,
        items: [
          { name: 'QSC K12', image: IMG('qsc-k12.jpg') },
          { name: 'LD SYSTEMS 15A-G3', image: IMG('ld-systems-15a-g3.jpg') },
          { name: 'LD SYSTEMS ICOA 12"', image: IMG('ld-systems-icoa-12.jpg') },
        ],
      },
      {
        subtitle: 'IN EAR MONITORS (IEM)',
        items: [
          { name: 'SENNHEISER IEM G3', image: IMG('sennheiser-iem-g3.jpg') },
          { name: 'SENNHEISER IEM G4', image: IMG('sennheiser-iem-g4.jpg') },
        ],
      },
    ],
  },
  {
    id: 'amplifiers',
    title: 'Amplifiers',
    description:
      "An amplifier, often called an 'amp,' is an electronic device designed to boost the power, voltage, or current of a signal for high-output PA systems.",
    thumbnail: '/images/amplifiers.jpg',
    groups: [
      {
        subtitle: null,
        items: [
          { name: 'CROWN IT12000HD', image: IMG('crown-it12000hd.jpg') },
          { name: 'CROWN ITECH 4x3500HD', image: IMG('crown-itech-4x3500hd.jpg') },
          { name: 'CROWN ITECH 12000HD', image: IMG('crown-itech-12000hd.jpg') },
          { name: 'QSC RMX 5050', image: IMG('qsc-rmx5050.jpg') },
          { name: 'CROWN XTi 6002', image: IMG('crown-xti6002.jpg') },
        ],
      },
    ],
  },
  {
    id: 'audio-consoles',
    title: 'Audio Consoles',
    description:
      'Audio Consoles are essential tools in various settings, from live events to recording studios. They serve as the central hub for mixing every input.',
    thumbnail: '/images/audio-consoles.jpg',
    groups: [
      {
        subtitle: null,
        items: [
          { name: 'ALLEN & HEATH Qu-32', image: IMG('allen-heath-qu32.jpg') },
          { name: 'MIDAS M32', image: IMG('midas-m32.jpg') },
          { name: 'MIDAS VERONA 240', image: IMG('midas-verona-240.jpg') },
          { name: 'ALLEN & HEATH GL2800', image: IMG('allen-heath-gl2800.jpg') },
          { name: 'DYNACORD CMS2200', image: IMG('dynacord-cms2200.jpg') },
        ],
      },
      {
        subtitle: 'DJ GEAR',
        items: [
          { name: 'ALPHA-THETA XDJ-AZ', image: IMG('alpha-theta-xdj-az.jpg') },
          { name: 'PIONEER DJM-2000 (NEXUS)', image: IMG('pioneer-djm-2000-nexus.jpg') },
        ],
      },
    ],
  },
  {
    id: 'backline',
    title: 'Backline',
    description:
      'In Live music, the backline includes the instruments, amplifiers, and other gear that musicians need to perform, such as guitar and bass amps.',
    thumbnail: '/images/backline.png',
    groups: [
      {
        subtitle: 'LEAD GUITAR',
        items: [
          { name: 'MARSHALL JCM900', image: null },
          { name: 'FENDER TWIN REVERB', image: null },
          { name: 'FENDER ML212 SIGNATURE SERIES', image: null },
          { name: 'ROLAND JC120', image: null },
          { name: 'LEAD GUITAR CABINETS', image: null },
          { name: 'MARSHALL 1960A', image: null },
        ],
      },
      {
        subtitle: 'BASS GUITAR',
        items: [
          { name: 'MARK BASS LITTLE MARK 800 TUBE', image: null },
          { name: 'EBS CLASSIC 250', image: null },
          { name: 'HARTKE TX-600', image: null },
          { name: 'AMPEG SVT4PRO', image: null },
        ],
      },
      {
        subtitle: 'BASS CABINETS',
        items: [
          { name: 'MARK BASS 104 HR', image: null },
          { name: 'EBS CLASSIC 4 x 10', image: null },
          { name: 'HARTKE 4 x 10', image: null },
          { name: 'AMPEG SVT810E', image: null },
        ],
      },
      {
        subtitle: 'KEYBOARD AMPS',
        items: [
          { name: 'ROLAND KC-150', image: null },
          { name: 'ROLAND KC-550', image: null },
          { name: 'ROLAND KC-880', image: null },
        ],
      },
    ],
  },
  {
    id: 'musical-instruments',
    title: 'Musical Instruments',
    description:
      'Musical instruments are devices that produce sound and are integral to human culture. They come in various types.',
    thumbnail: '/images/musical-instruments.jpg',
    groups: [{ subtitle: null, items: [{ name: 'UPDATING LIST', image: null }] }],
    note: 'New editions in the pipeline, coming soon!',
  },
  {
    id: 'speakers',
    title: 'Speakers',
    description:
      'A speaker, also called a loudspeaker, is a device that converts electrical energy into sound energy for full-range PA and line-array systems.',
    thumbnail: '/images/speakers.jpg',
    groups: [
      {
        subtitle: null,
        items: [
          { name: 'JBL VTX A8', image: IMG('jbl-vtx-a8.jpg') },
          { name: 'JBL VTX B28 SUBS', image: IMG('jbl-vtx-b28.jpg') },
          { name: 'JBL SRX910LA', image: IMG('jbl-srx910la.jpg') },
          { name: 'JBL SRX928LS SUBS', image: IMG('jbl-srx928ls.jpg') },
          { name: 'JBL SRX725 (2-WAY)', image: IMG('jbl-srx725.jpg') },
          { name: 'JBL VRX932LA LINE ARRAY', image: IMG('jbl-vrx932la.jpg') },
          { name: 'JBL STX828S SUBS', image: IMG('jbl-stx828s.jpg') },
        ],
      },
    ],
  },
];

const countItems = (cat) => cat.groups.reduce((sum, g) => sum + g.items.length, 0);

const Reveal = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

const ItemCard = ({ item, delay }) => {
  const [imgFailed, setImgFailed] = useState(!item.image);

  return (
    <Reveal delay={delay}>
      <div
        className="rounded-xl overflow-hidden transition-all duration-300"
        style={{ border: '1px solid rgba(255,255,255,0.08)', backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)' }}
      >
        <div
          className="w-full aspect-square flex flex-col items-center justify-center gap-2.5 p-4"
          style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
        >
          {!imgFailed ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-contain"
              style={{ filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.45))' }}
              onError={() => setImgFailed(true)}
            />
          ) : (
            <>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <Camera size={16} color="rgba(255,255,255,0.35)" />
              </div>
              <span
                className="text-[10px] uppercase"
                style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.12em' }}
              >
                Photo coming soon
              </span>
            </>
          )}
        </div>
        <div className="px-4 py-3.5">
          <p style={{ color: 'rgba(255,255,255,0.85)', fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '13px' }}>
            {item.name}
          </p>
        </div>
      </div>
    </Reveal>
  );
};

const Services = () => {
  const [view, setView] = useState('categories');
  const [selectedCat, setSelectedCat] = useState(null);
  const [query, setQuery] = useState('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openCategory = (id) => {
    setSelectedCat(id);
    setView('detail');
    setQuery('');
  };

  const backToCategories = () => {
    setView('categories');
    setSelectedCat(null);
  };

  const isSearching = query.trim().length > 0;

  const filteredResults = useMemo(() => {
    if (!isSearching) return null;
    const q = query.trim().toLowerCase();
    const results = [];
    equipmentData.forEach((cat) => {
      cat.groups.forEach((group) => {
        group.items.forEach((item) => {
          if (item.name.toLowerCase().includes(q)) {
            results.push({ item, category: cat.title, categoryId: cat.id, subtitle: group.subtitle });
          }
        });
      });
    });
    return results;
  }, [query, isSearching]);

  const activeCategory = equipmentData.find((c) => c.id === selectedCat);

  return (
    <section id="equipment" className="relative w-full bg-black scroll-mt-24 overflow-hidden">
      {/* ===================== VIDEO BACKGROUND ONLY ===================== */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.75 }}
        >
          <source src="/background-vedio.mp4" type="video/mp4" />
        </video>

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.70) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.75) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.55) 100%)',
          }}
        />
      </div>
      {/* ================================================================ */}

      {/* ===== Header (scaled down) ===== */}
      <Reveal className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 lg:pt-32">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              className="text-[28px] sm:text-[42px] md:text-[56px] uppercase"
              style={{ fontFamily: '"Climate Crisis", cursive', fontWeight: 400, lineHeight: '1.05', margin: 0 }}
            >
              <span style={{ color: '#FFF' }}>Our </span>
              <span
                style={{
                  background: 'linear-gradient(91deg, #FC1215 1.47%, #A70914 98.89%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Services
              </span>
            </h2>

            <p
              className="mt-4 text-sm sm:text-base"
              style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif', fontWeight: 300, lineHeight: '1.75' }}
            >
              Cutting-edge audio rentals equipped with the latest state-of-the-art gear for
              any event — from microphones and consoles to full line-array systems.
            </p>
          </div>

          {view === 'categories' && (
            <div className="w-full lg:w-[280px] flex-shrink-0">
              <div
                className="flex items-center gap-3 rounded-full px-4 py-2.5"
                style={{ border: '1px solid rgba(255,255,255,0.15)', backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)' }}
              >
                <Search size={16} color="rgba(255,255,255,0.4)" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search equipment..."
                  className="bg-transparent outline-none w-full text-sm"
                  style={{ color: '#FFF', fontFamily: 'Inter, sans-serif' }}
                />
              </div>
            </div>
          )}
        </div>
      </Reveal>

      {/* ===== Main content (scaled down) ===== */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14 pb-20 sm:pb-28">

        {view === 'categories' && isSearching && (
          <Reveal>
            <p
              className="mb-6 text-sm uppercase"
              style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.15em' }}
            >
              {filteredResults.length} result{filteredResults.length !== 1 ? 's' : ''} for "{query}"
            </p>
            {filteredResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredResults.map((r, i) => (
                  <button
                    key={i}
                    onClick={() => openCategory(r.categoryId)}
                    className="text-left rounded-xl px-5 py-4 transition-all duration-300"
                    style={{ border: '1px solid rgba(255,255,255,0.08)', backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(215,18,32,0.4)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                  >
                    <p style={{ color: '#FFF', fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                      {r.item.name}
                    </p>
                    <p
                      className="mt-1 text-xs uppercase"
                      style={{ color: '#D71220', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.08em' }}
                    >
                      {r.category}{r.subtitle ? ` · ${r.subtitle}` : ''}
                    </p>
                  </button>
                ))}
              </div>
            ) : (
              <p style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter, sans-serif' }}>
                No equipment matched your search.
              </p>
            )}
          </Reveal>
        )}

        {/* ===== VERTICAL LIST — HIGHLIGHTED CARDS ===== */}
        {view === 'categories' && !isSearching && (
          <div className="flex flex-col gap-4">
            {equipmentData.map((cat, i) => (
              <Reveal key={cat.id} delay={i * 60}>
                <button
                  onClick={() => openCategory(cat.id)}
                  className="group w-full text-left rounded-xl overflow-hidden transition-all duration-300"
                  style={{
                    backgroundColor: 'rgba(0,0,0,0.65)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderLeft: '3px solid transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(215,18,32,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(215,18,32,0.35)';
                    e.currentTarget.style.borderLeftColor = '#D71220';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.65)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.borderLeftColor = 'transparent';
                  }}
                >
                  <div className="flex items-center gap-4 sm:gap-5 p-4 sm:p-5">
                    {/* Thumbnail */}
                    <div
                      className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-lg overflow-hidden"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      {cat.thumbnail ? (
                        <img
                          src={cat.thumbnail}
                          alt={cat.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Camera size={20} color="rgba(255,255,255,0.2)" />
                        </div>
                      )}
                    </div>

                    {/* Text content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <h3
                          className="text-sm sm:text-base uppercase"
                          style={{
                            fontFamily: 'Montserrat, sans-serif',
                            color: '#FFF',
                            fontWeight: 600,
                            letterSpacing: '0.04em',
                          }}
                        >
                          {cat.title}
                        </h3>
                        <ArrowUpRight
                          size={16}
                          color="#D71220"
                          className="flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </div>
                      <p
                        className="mt-1.5 text-xs sm:text-sm leading-relaxed max-w-xl"
                        style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}
                      >
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}

        {/* ===== Category detail view ===== */}
        {view === 'detail' && activeCategory && (
          <div>
            <button
              onClick={backToCategories}
              className="inline-flex items-center gap-2 mb-8 text-sm uppercase transition-colors duration-300"
              style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.08em' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#D71220'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
            >
              <ArrowLeft size={16} />
              Back to Equipment
            </button>

            <Reveal key={activeCategory.id}>
              <div className="flex items-center justify-between mb-8 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <h3
                  className="text-xl sm:text-2xl"
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    color: '#FFF',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.03em',
                  }}
                >
                  {activeCategory.title}
                </h3>
                <span
                  className="text-sm"
                  style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter, sans-serif' }}
                >
                  {countItems(activeCategory)} items
                </span>
              </div>

              <div className="space-y-10">
                {activeCategory.groups.map((group, gi) => (
                  <div key={gi}>
                    {group.subtitle && (
                      <p
                        className="mb-4 text-xs sm:text-sm"
                        style={{
                          color: '#D71220',
                          fontFamily: 'Montserrat, sans-serif',
                          fontWeight: 500,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {group.subtitle}
                      </p>
                    )}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                      {group.items.map((item, ii) => (
                        <ItemCard key={ii} item={item} delay={ii * 30} />
                      ))}
                    </div>
                  </div>
                ))}
                {activeCategory.note && (
                  <p className="text-sm italic" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter, sans-serif' }}>
                    {activeCategory.note}
                  </p>
                )}
              </div>
            </Reveal>
          </div>
        )}

        {/* CTA */}
        {view === 'categories' && !isSearching && (
          <Reveal delay={120}>
            <div
              className="mt-12 sm:mt-16 rounded-2xl px-6 sm:px-10 py-7 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left"
              style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div>
                <p
                  className="text-sm sm:text-base"
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    color: '#FFF',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.03em',
                  }}
                >
                  Need something specific?
                </p>
                <p className="mt-1 text-xs sm:text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
                  We support individual item requests and custom packages for any event.
                </p>
              </div>
              <button
                onClick={scrollToContact}
                className="flex-shrink-0 rounded-full px-6 py-2.5 uppercase text-xs sm:text-sm transition-all duration-300"
                style={{
                  backgroundColor: '#D71220',
                  color: '#FFF',
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  border: 'none',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#A70914'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#D71220'; }}
              >
                Request Quote
              </button>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default Services;