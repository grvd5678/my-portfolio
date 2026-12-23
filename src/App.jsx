import { useState, useEffect, useCallback } from 'react';
import CyberBackground from './components/CyberBackground';
import Navbar from './layout/Navbar';
import Footer from './layout/Footer';
import Loader from './components/Loader';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToSlide = useCallback((index) => {
    const id = SECTION_IDS[index];
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setCurrentSlide(index);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SECTION_IDS.indexOf(entry.target.id);
            if (idx !== -1) {
              setCurrentSlide(idx);
            }
          }
        });
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: 0.05,
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#050505] text-gray-100">
      <Loader />
      <CyberBackground />
      <Navbar currentSlide={currentSlide} onSelectSlide={goToSlide} />

      <main className="relative z-10 w-full">
        <section id="hero" className="min-h-[100svh] w-full flex items-center justify-center pt-20">
          <Hero onNavigateSlide={goToSlide} />
        </section>

        <section
          id="about"
          className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <About />
        </section>

        <section
          id="skills"
          className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <Skills onNavigateSlide={goToSlide} />
        </section>

        <section
          id="projects"
          className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <Projects />
        </section>

        <section
          id="experience"
          className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <Experience />
        </section>

        <section
          id="contact"
          className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
