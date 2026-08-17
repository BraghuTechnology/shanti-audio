
const Icon = ({ name, className }) => {
  const icons = {
    facebook: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
    instagram: (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
    twitter: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
    whatsapp: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
      </svg>
    ),
    phone: (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    mail: (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    map: (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  };
  return icons[name];
};

const Footer = () => {
  return (
    <footer className="relative bg-black text-gray-300 py-8 md:py-16 px-6 md:px-8 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/Footer/footer-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-2 md:flex md:flex-wrap gap-6 md:gap-12 justify-between">
        {/* Brand Column */}
        <div className="col-span-2 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start gap-4 w-full md:w-64 pb-4 md:pb-0 border-b md:border-b-0 border-gray-800">
          <img
            src="/home/logo.png"
            alt="Shanti Audio"
            className="w-16 h-16 md:w-28 md:h-28 rounded-full border-2 border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.3)] object-cover"
          />
          <div className="flex gap-3 md:gap-4">
            <Icon
              name="facebook"
              className="w-5 h-5 text-black hover:text-orange-500 cursor-pointer bg-white p-0.5 rounded"
            />
            <Icon
              name="instagram"
              className="w-5 h-5 text-black hover:text-orange-500 cursor-pointer bg-white p-0.5 rounded"
            />
            <Icon
              name="twitter"
              className="w-5 h-5 text-black hover:text-orange-500 cursor-pointer bg-white p-0.5 rounded"
            />
            <Icon
              name="whatsapp"
              className="w-5 h-5 text-black hover:text-orange-500 cursor-pointer bg-white p-0.5 rounded"
            />
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="flex-1 min-w-[130px]">
          <h3 className="bg-gradient-to-r from-[#EF4444] to-[#A855F7] bg-clip-text text-transparent font-bold text-lg md:text-xl mb-2 md:mb-3 uppercase tracking-wide">
            Quick Links
          </h3>
          <ul className="space-y-1.5 md:space-y-2 text-base">
            {[
              { name: "Home", href: "#home" },
              { name: "About", href: "#about" },
              { name: "Testimonial", href: "#testimonial" },
              { name: "Contact", href: "#contact" },
              { name: "Upcoming events", href: "#events" },
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-white cursor-pointer transition-colors block"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support Column */}
        <div className="flex-1 min-w-[130px]">
          <h3 className="bg-gradient-to-r from-[#EF4444] to-[#A855F7] bg-clip-text text-transparent font-bold text-lg md:text-xl mb-2 md:mb-3 uppercase tracking-wide">
            Support
          </h3>
          <ul className="space-y-1.5 md:space-y-2 text-base">
            {["Booking", "Pricing", "Events", "Help", "Terms"].map((link) => (
              <li
                key={link}
                className="hover:text-white cursor-pointer transition-colors"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Column */}
        <div className="col-span-2 md:col-span-1 flex-1 min-w-[200px] pt-2 md:pt-0 border-t md:border-t-0 border-gray-800">
          <h3 className="bg-gradient-to-r from-[#EF4444] to-[#A855F7] bg-clip-text text-transparent font-bold text-lg md:text-xl mb-2 md:mb-3 uppercase tracking-wide">
            Contact Info
          </h3>
          <ul className="space-y-2 md:space-y-3 text-base">
            <li className="flex items-start gap-3">
              <Icon name="phone" className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" /> 
              <span>+1 (800) 456-7788</span>
            </li>
            <li className="flex items-start gap-3">
              <Icon name="mail" className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" /> 
              <span>Shantiaudio@gmail.com</span>
            </li>
            <li className="flex items-start gap-3">
              <Icon name="map" className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" /> 
              <span>Pune, Maharashtra</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;