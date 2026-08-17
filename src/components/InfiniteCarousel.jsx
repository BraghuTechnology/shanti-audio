import { useState, useEffect } from "react";

const Card = ({ date, day, month, location, image }) => (
  <div className="flex-none w-[260px] h-[220px] sm:w-[360px] sm:h-[300px] p-2 sm:p-3">
    <div
      className="relative flex flex-col w-full h-full bg-black overflow-hidden shadow-xl transition-all duration-300 hover:scale-[1.02]"
      style={{
        borderRadius: "16px",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#dc2626",
      }}
    >
      {/* Header Section: Date & Day */}
      <div className="h-[64px] sm:h-[90px] flex items-center px-4 sm:px-6 bg-black shrink-0 z-10">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="text-3xl sm:text-5xl font-bold text-red-600 leading-none tracking-tighter">
            {date}
          </div>
          <div className="flex flex-col pt-1">
            <div className="text-sm sm:text-xl font-semibold text-white leading-tight">
              {day}
            </div>
            <div className="text-xs sm:text-sm text-gray-300 font-medium">{month}</div>
          </div>
        </div>
      </div>

      {/* Image Section */}
      <div
        className="flex-grow bg-cover bg-center relative"
        style={{
          backgroundImage: image ? `url(${image})` : "none",
          backgroundColor: "#171717",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        <div className="absolute bottom-2 left-4 sm:bottom-4 sm:left-6 text-sm sm:text-base text-neutral-300 z-10 truncate pr-4 sm:pr-6 font-medium">
          {location}
        </div>
      </div>
    </div>
  </div>
);

const INITIAL_EVENTS = [
  { id: 1, date: "19", day: "Friday", month: "February", location: "Bharati Vidyapeeth, Pune", image: "https://images.unsplash.com/photo-1590608897129-a99669f2c68e?w=800&q=80" },
  { id: 2, date: "21", day: "Thursday", month: "May", location: "Kharadi, Pune", image: "https://images.unsplash.com/photo-1611788281318-59552d1ff9f3?w=800&q=80" },
  { id: 3, date: "15", day: "Friday", month: "May", location: "City Center", image: "https://images.unsplash.com/photo-1501386761578-eab5c99f8b7a?w=800&q=80" },
  { id: 4, date: "02", day: "Saturday", month: "May", location: "Phoenix Mall", image: "https://images.unsplash.com/photo-1516280440684-37199d61958a?w=800&q=80" },
];

const EVENTS_STORAGE_KEY = "shanti_events";
const EVENTS_UPDATED_EVENT = "shanti_events_updated";

const InfiniteCarousel = () => {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length > 0) return parsed;
      } catch (e) {
        console.error("Error parsing localStorage", e);
      }
    }
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(INITIAL_EVENTS));
    return INITIAL_EVENTS;
  });

  useEffect(() => {
    const loadEvents = () => {
      const saved = localStorage.getItem(EVENTS_STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.length > 0) {
            setEvents(parsed);
          }
        } catch (e) {
          console.error("Error loading events", e);
        }
      }
    };

    // "storage" fires when localStorage changes in another tab;
    // the custom event fires when AdminPanel updates it in this same tab.
    window.addEventListener("storage", loadEvents);
    window.addEventListener(EVENTS_UPDATED_EVENT, loadEvents);

    return () => {
      window.removeEventListener("storage", loadEvents);
      window.removeEventListener(EVENTS_UPDATED_EVENT, loadEvents);
    };
  }, []);

  if (!events || events.length === 0) return null;

  // Duplicate items if the list is short, so the seamless infinite-scroll
  // math (which relies on translateX(-50%)) still has enough width to work.
  const displayItems = events.length < 4
    ? [...events, ...events, ...events, ...events]
    : [...events, ...events];

  return (
    <div className="bg-black py-10 overflow-hidden space-y-6">
      {/* Top Row: Left-to-Right */}
      <div className="ic-marquee-container flex">
        <div className="flex ic-animate-marquee">
          {displayItems.map((event, index) => (
            <Card key={`f-${event.id ?? index}-${index}`} {...event} />
          ))}
        </div>
      </div>

      {/* Bottom Row: Right-to-Left */}
      <div className="ic-marquee-container flex">
        <div className="flex ic-animate-marquee-reverse">
          {displayItems.map((event, index) => (
            <Card key={`r-${event.id ?? index}-${index}`} {...event} />
          ))}
        </div>
      </div>

      {/*
        Scoped with an "ic-" prefix so these never collide with the global
        .animate-marquee / .animate-marquee-reverse classes defined in
        App.css (which use different keyframes/timing for other elements).
      */}
      <style>{`
        @keyframes ic-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes ic-marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .ic-animate-marquee {
          animation: ic-marquee 25s linear infinite;
        }
        .ic-animate-marquee-reverse {
          animation: ic-marquee-reverse 25s linear infinite;
        }
        .ic-marquee-container:hover .ic-animate-marquee,
        .ic-marquee-container:hover .ic-animate-marquee-reverse {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default InfiniteCarousel;