const Footer = () => {
  return (
    <footer className="relative z-10 w-full mt-8">
      {/* Subtle glowing cyan horizontal divider */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#22d3ee]/50 to-transparent" />

      <div className="border-t border-white/10 bg-black/80 backdrop-blur-md py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          {/* Left: Wordmark */}
          <div className="font-bold text-sm text-white tracking-tight">
            Gourav Das<span className="text-[#22d3ee]">.</span>
          </div>

          {/* Center: Copyright */}
          <p className="text-gray-400 text-center">
            © {new Date().getFullYear()} Gourav Das. All rights reserved.
          </p>

          {/* Right: Tagline */}
          <p className="text-gray-400 flex items-center gap-1.5">
            <span>Designed &amp; built with</span>
            <span className="text-[#22d3ee] text-sm leading-none" aria-label="love">♥</span>
            <span>in India</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
