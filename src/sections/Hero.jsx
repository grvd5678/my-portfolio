import { ArrowUpRight, Mail } from 'lucide-react';

const Hero = ({ onNavigateSlide }) => {
  const roles = [
    'Full-Stack Engineering',
    'Cloud & Distributed Systems',
    'AI & Graph Architecture',
  ];

  const socials = [
    {
      label: 'GitHub',
      href: 'https://github.com/grvd5678',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/gourav-das-7a94a02b1',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: 'Twitter / X',
      href: 'https://twitter.com/gourav_das17281',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: 'Email',
      href: 'mailto:gouravdas350@gmail.com',
      icon: <Mail size={16} />,
    },
  ];

  return (
    <div className="relative w-full min-h-[calc(100svh-5rem)] flex flex-col justify-between overflow-hidden px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
      {/* Receding Perspective Wireframe Grid Floor */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] overflow-hidden opacity-45"
        aria-hidden="true"
      >
        <div className="hero-grid-floor w-[200%] h-[200%] -ml-[50%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
      </div>

      {/* Far-Left Edge: Vertical SCROLL DOWN indicator */}
      <button
        onClick={() => onNavigateSlide && onNavigateSlide(1)}
        aria-label="Scroll down to About section"
        className="hidden xl:flex flex-col items-center gap-3 absolute left-6 bottom-12 z-20 group cursor-pointer"
      >
        <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-gray-400 group-hover:text-[#22d3ee] transition-colors [writing-mode:vertical-rl] rotate-180">
          SCROLL DOWN
        </span>
        <span className="w-[1px] h-14 bg-gradient-to-b from-white/25 to-[#22d3ee]/60" />
        <span className="w-2 h-2 rounded-full bg-[#22d3ee] glow-dot" />
      </button>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between">
        {/* Top Row: Micro-CTA on Top-Left + Status Pill on Top-Right */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => onNavigateSlide && onNavigateSlide(3)}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0a0a0a]/90 border border-white/[0.12] hover:border-[#22d3ee]/50 text-[11px] font-mono tracking-[0.18em] uppercase text-gray-200 hover:text-white transition-all group"
          >
            <span className="w-2 h-2 rounded-full bg-[#22d3ee] glow-dot" />
            <span>VIEW PROJECTS</span>
            <ArrowUpRight
              size={14}
              className="text-[#22d3ee] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </button>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a0a0a]/80 border border-white/[0.1] text-[11px] font-mono text-gray-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />
            <span>AWS CCP 1000/1000 • Open to Relocate</span>
          </div>
        </div>

        {/* Centerpiece: Massive 3D Chrome Typography + Portrait */}
        <div className="relative my-auto py-8 sm:py-12 flex items-center justify-center">
          {/* Massive 3D Chrome Backdrop Text */}
          <h1
            className="select-none text-center font-black uppercase tracking-[-0.03em] leading-[0.88] chrome-text-silver text-[13vw] sm:text-[11vw] lg:text-[128px] xl:text-[152px] w-full pointer-events-none"
            aria-label="Full-Stack Developer"
          >
            DEVELOPER
          </h1>

          {/* Center Portrait Card / Silhouette */}
          <div className="relative z-10 -mt-4 sm:mt-0 w-44 h-56 sm:w-56 sm:h-72 md:w-64 md:h-80 rounded-2xl overflow-hidden border border-white/[0.14] bg-[#0a0a0a] shadow-[0_25px_70px_-15px_rgba(34,211,238,0.22)]">
            <img
              src="/profile.jpeg"
              alt="Gourav Das"
              className="w-full h-full object-cover object-top grayscale-[15%] contrast-[1.08]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
            {/* Cyan corner accents */}
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#22d3ee]" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#22d3ee]" />
          </div>
        </div>

        {/* Bottom Row: Name + Socials (Left) & Role List (Right) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-4">
          {/* Bottom-Left: Intro + Name + Socials */}
          <div>
            <p className="text-xs font-mono tracking-[0.28em] uppercase text-[#22d3ee] mb-1.5">
              HELLO, I&apos;M
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none mb-5">
              GOURAV DAS
            </h2>

            <div className="flex items-center gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl bg-[#0a0a0a] border border-white/[0.1] hover:border-[#22d3ee]/60 flex items-center justify-center text-gray-300 hover:text-[#22d3ee] transition-all duration-200 hover:-translate-y-0.5"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom-Right: 3-Item Vertical Role List */}
          <div className="flex flex-col gap-2.5 md:items-end">
            {roles.map((role) => (
              <div
                key={role}
                className="flex items-center gap-2.5 text-sm sm:text-base font-medium text-gray-200"
              >
                <span className="text-[#22d3ee] text-xs" aria-hidden="true">★</span>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
