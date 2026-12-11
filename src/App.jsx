import { useState, useEffect, useCallback } from 'react';
import CyberBackground from './components/CyberBackground';
import Navbar from './layout/Navbar';
import PageProgress from './components/PageProgress';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import Loader from './components/Loader';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import ProjectsWeb from './sections/ProjectsWeb';
import ProjectsAI from './sections/ProjectsAI';
import ProjectsSystems from './sections/ProjectsSystems';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects-web',
  'projects-ai',
  'projects-systems',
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

  // Track active section automatically while scrolling vertically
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
        rootMargin: '-35% 0px -45% 0px',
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
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#06060f] text-gray-100">
      <Loader />
      <ScrollProgress />
      <CyberBackground />
      <Navbar currentSlide={currentSlide} onSelectSlide={goToSlide} />
      <PageProgress currentSlide={currentSlide} onSelectSlide={goToSlide} />
      <ScrollToTop />

      {/* Smooth Single-Page Vertical Scroll Sections */}
      <main className="relative z-10 w-full">
        <section
          id="hero"
          className="min-h-screen w-full flex items-center justify-center pt-20 pb-12 px-4"
        >
          <Hero onNavigateSlide={goToSlide} />
        </section>

        <section
          id="about"
          className="min-h-screen w-full flex items-center justify-center py-20 px-4 border-t border-white/[0.04]"
        >
          <About />
        </section>

        <section
          id="skills"
          className="min-h-screen w-full flex items-center justify-center py-20 px-4 border-t border-white/[0.04]"
        >
          <Skills onNavigateSlide={goToSlide} />
        </section>

        <section
          id="projects-web"
          className="min-h-screen w-full flex items-center justify-center py-20 px-4 border-t border-white/[0.04]"
        >
          <ProjectsWeb />
        </section>

        <section
          id="projects-ai"
          className="min-h-screen w-full flex items-center justify-center py-20 px-4 border-t border-white/[0.04]"
        >
          <ProjectsAI />
        </section>

        <section
          id="projects-systems"
          className="min-h-screen w-full flex items-center justify-center py-20 px-4 border-t border-white/[0.04]"
        >
          <ProjectsSystems />
        </section>

        <section
          id="experience"
          className="min-h-screen w-full flex items-center justify-center py-20 px-4 border-t border-white/[0.04]"
        >
          <Experience />
        </section>

        <section
          id="contact"
          className="min-h-screen w-full flex items-center justify-center py-20 px-4 border-t border-white/[0.04]"
        >
          <Contact />
        </section>
      </main>
    </div>
  );
}

export default App;
