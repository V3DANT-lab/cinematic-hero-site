"use client";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-6 md:px-12 py-6 flex items-center justify-between">
      {/* Brand */}
      <div className="pointer-events-auto flex flex-col cursor-pointer select-none group">
        <span className="text-sm font-semibold tracking-tight text-white uppercase group-hover:text-neutral-200 transition-colors">
          YOUR BRAND
        </span>
        <span className="text-[10px] tracking-[0.25em] uppercase text-white/50 font-mono mt-0.5">
          THREE WORDS HERE
        </span>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Main Navigation"
        className="hidden md:flex pointer-events-auto items-center gap-8 px-6 py-2.5 rounded-full border border-white/10 backdrop-blur-md shadow-2xl"
      >
        <a
          href="#home"
          className="text-xs font-medium uppercase tracking-wider text-white/70 hover:text-white transition-colors duration-200"
        >
          Home
        </a>
        <a
          href="#about"
          className="text-xs font-medium uppercase tracking-wider text-white/70 hover:text-white transition-colors duration-200"
        >
          About
        </a>
        <a
          href="#contact"
          className="text-xs font-medium uppercase tracking-wider text-white/70 hover:text-white transition-colors duration-200"
        >
          Contact
        </a>
      </nav>

      {/* CTA Button */}
      <div className="pointer-events-auto">
        <a
          href="#contact"
          className="group flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-neutral-200 transition-all duration-300 shadow-lg shadow-white/5 cursor-pointer"
        >
          <span>Get in touch</span>
          <span className="w-6 h-6 rounded-full text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1" style={{background:'rgba(0,0,0,0.6)'}}>
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}
