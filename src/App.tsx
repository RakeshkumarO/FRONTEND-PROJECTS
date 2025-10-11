import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Portfolio from './components/sections/Portfolio';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';
import CursorBlur from './components/ui/CursorBlur';

const sectionColors: { [key: string]: string } = {
  home: 'bg-primary/70',
  about: 'bg-blur-pink/70',
  services: 'bg-blur-red/70',
  portfolio: 'bg-blur-green/70',
  contact: 'bg-secondary/70',
};

function App() {
  const [sectionBasedColor, setSectionBasedColor] = useState(sectionColors.home);
  const [isHoveringServices, setIsHoveringServices] = useState(false);
  const [isCursorVisible, setIsCursorVisible] = useState(true);

  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    services: useRef<HTMLDivElement>(null),
    portfolio: useRef<HTMLDivElement>(null),
    contact: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.4, // When 40% of the section is visible
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          if (sectionColors[sectionId]) {
            setSectionBasedColor(sectionColors[sectionId]);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const refs = Object.values(sectionRefs);
    refs.forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      refs.forEach(ref => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  // Use the neon blue color when hovering over services, otherwise use the section-based color.
  const finalCursorColor = isHoveringServices ? 'bg-primary/70' : sectionBasedColor;

  return (
    <main className="relative">
      <CursorBlur colorClass={finalCursorColor} isVisible={isCursorVisible} />
      <Header setIsCursorVisible={setIsCursorVisible} />
      <div id="home" ref={sectionRefs.home}><Hero setIsCursorVisible={setIsCursorVisible} /></div>
      <div id="about" ref={sectionRefs.about}><About /></div>
      <div 
        id="services" 
        ref={sectionRefs.services}
        onMouseEnter={() => setIsHoveringServices(true)}
        onMouseLeave={() => setIsHoveringServices(false)}
      >
        <Services />
      </div>
      <div id="portfolio" ref={sectionRefs.portfolio}><Portfolio /></div>
      <div id="contact" ref={sectionRefs.contact}><Contact setIsCursorVisible={setIsCursorVisible} /></div>
      <Footer />
    </main>
  );
}

export default App;
