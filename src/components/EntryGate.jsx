import { useState } from 'react';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/sound';

const EntryGate = ({ onEnter }) => {
  const [closing, setClosing] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleEnter = (withSound) => {
    soundEngine.setMuted(!withSound);
    if (withSound) {
      soundEngine.playEnterChime();
    }
    if (onEnter) {
      onEnter(withSound);
    }
    setClosing(true);
    setTimeout(() => setDismissed(true), 500);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center px-6 transition-all duration-500 ${
        closing ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Enter Portfolio"
    >
      {/* Subtle radial cyan glow */}
      <div
        className="pointer-events-none absolute w-[520px] h-[520px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.35) 0%, transparent 70%)' }}
      />

      {/* Framed Welcome Card with Cyan Corner Brackets */}
      <div className="relative max-w-lg w-full p-8 sm:p-10 rounded-2xl bg-[#0a0a0a]/90 border border-white/[0.1] backdrop-blur-2xl text-center shadow-[0_25px_80px_-20px_rgba(34,211,238,0.22)]">
        <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-6 h-6 border-t-2 border-l-2 border-[#22d3ee] rounded-tl-2xl" />
        <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-6 h-6 border-b-2 border-r-2 border-[#22d3ee] rounded-br-2xl" />

        <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#22d3ee] mb-4">
          PORTFOLIO EXPERIENCE
        </p>

        <h1 className="text-4xl sm:text-6xl font-black tracking-[0.14em] chrome-text uppercase select-none">
          GOURAV
        </h1>

        {/* Cyan horizon line */}
        <div className="w-48 sm:w-64 h-[1px] mx-auto my-4 bg-gradient-to-r from-transparent via-[#22d3ee] to-transparent opacity-80" />

        {/* Volume Recommendation */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs text-gray-300 mt-2 mb-7">
          <Volume2 size={14} className="text-[#22d3ee]" />
          <span>Turn up your volume for the best experience</span>
        </div>

        {/* Enter CTA */}
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={() => handleEnter(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#22d3ee] hover:bg-cyan-300 text-black font-mono font-bold text-xs tracking-[0.2em] uppercase transition-all duration-200 hover:-translate-y-0.5 shadow-[0_0_28px_rgba(34,211,238,0.35)]"
          >
            <span>ENTER PORTFOLIO</span>
            <ArrowUpRight size={15} />
          </button>

          <button
            onClick={() => handleEnter(false)}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-gray-500 hover:text-gray-300 transition-colors py-1"
          >
            <VolumeX size={12} />
            <span>Continue without sound</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EntryGate;
