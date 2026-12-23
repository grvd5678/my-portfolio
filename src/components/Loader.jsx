import { useEffect, useState } from 'react';

const Loader = () => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 850);
    const removeTimer = setTimeout(() => setVisible(false), 1250);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center transition-opacity duration-400 pointer-events-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center">
        <span className="text-5xl sm:text-7xl md:text-8xl font-black tracking-[0.18em] chrome-text select-none">
          GOURAV
        </span>
        {/* Cyan-to-silver horizon reflection line */}
        <div className="w-64 sm:w-96 h-[1px] mt-3 bg-gradient-to-r from-transparent via-[#22d3ee] to-transparent opacity-80" />
        <span className="mt-3 text-[10px] font-mono tracking-[0.35em] uppercase text-gray-400">
          Initializing Portfolio
        </span>
      </div>
    </div>
  );
};

export default Loader;
