import { useState } from 'react';
import { Menu, X, Download, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/sound';

const navItems = [
  { label: 'Home', slideIndex: 0 },
  { label: 'About', slideIndex: 1 },
  { label: 'Skills', slideIndex: 2 },
  { label: 'Projects', slideIndex: 3 },
  { label: 'Experience', slideIndex: 4 },
  { label: 'Contact', slideIndex: 5 },
];

const Navbar = ({ currentSlide = 0, onSelectSlide, soundEnabled = true, onToggleSound }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (slideIndex) => {
    soundEngine.playClick();
    if (onSelectSlide) {
      onSelectSlide(slideIndex);
    }
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 h-20 bg-black/85 backdrop-blur-md border-b border-white/[0.12]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Wordmark */}
        <button
          onClick={() => handleNavClick(0)}
          className="text-lg sm:text-xl font-bold tracking-tight text-white focus:outline-none hover:opacity-90 transition-opacity"
        >
          Gourav Das<span className="text-[#22d3ee]">.</span>
        </button>

        {/* Center: Inline Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive = currentSlide === item.slideIndex;
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.slideIndex)}
                className={`relative text-sm font-medium transition-colors py-1 ${
                  isActive ? 'text-[#22d3ee]' : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#22d3ee] shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Sound Toggle + Download CV Pill + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute UI sounds' : 'Enable UI sounds'}
            title={soundEnabled ? 'Sound On' : 'Sound Off'}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 ${
              soundEnabled
                ? 'bg-[#22d3ee]/10 border-[#22d3ee]/40 text-[#22d3ee]'
                : 'bg-[#0a0a0a] border-white/[0.12] text-gray-400 hover:text-white'
            }`}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <a
            href="/Gourav_Das_Resume_SoftwareDev_ATS.pdf"
            download="Gourav_Das_Resume_SoftwareDev_ATS.pdf"
            onClick={() => soundEngine.playClick()}
            className="hidden sm:inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0a0a0a] border border-white/[0.14] hover:border-[#22d3ee]/60 text-xs font-semibold text-white tracking-wide transition-all duration-300 hover:shadow-[0_0_16px_rgba(34,211,238,0.2)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#22d3ee] glow-dot" />
            <span>Download CV</span>
            <Download size={13} className="text-gray-300" />
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="md:hidden text-gray-300 hover:text-white p-1.5 rounded-lg border border-white/10 bg-white/[0.03]"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#080808]/95 backdrop-blur-2xl border-b border-white/10 px-4 py-4 space-y-1.5">
          {navItems.map((item) => {
            const isActive = currentSlide === item.slideIndex;
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.slideIndex)}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                  isActive
                    ? 'text-[#22d3ee] bg-[#22d3ee]/10 border border-[#22d3ee]/25'
                    : 'text-gray-300 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />}
              </button>
            );
          })}

          <div className="pt-3 border-t border-white/10">
            <a
              href="/Gourav_Das_Resume_SoftwareDev_ATS.pdf"
              download="Gourav_Das_Resume_SoftwareDev_ATS.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#22d3ee] text-black text-xs font-bold tracking-wide"
            >
              <Download size={14} /> Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
