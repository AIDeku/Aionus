import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Features from './components/Features';
import Pricing from './components/Pricing';
import ROICalculator from './components/ROICalculator';
import Team from './components/Team';
import Resources from './components/Resources';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Testimonials from './components/Testimonials';
import AnimatedNotification from './components/AnimatedNotification';
import SmoothCursor from './components/SmoothCursor';
import ContactModal from './components/ContactModal';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('#home');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOpen = () => setIsContactModalOpen(true);
    window.addEventListener('open-contact-modal', handleOpen);
    return () => window.removeEventListener('open-contact-modal', handleOpen);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = mainRef.current?.querySelectorAll('section[id]');
      if (!sections || sections.length === 0) return;

      const scrollY = window.scrollY;
      const triggerOffset = 150; 

      let newActiveSectionId = '';

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i] as HTMLElement;
        if (section.offsetTop <= scrollY + triggerOffset) {
          newActiveSectionId = `#${section.id}`;
          break;
        }
      }

      setActiveSection(currentActive => {
        if (newActiveSectionId && newActiveSectionId !== currentActive) {
          return newActiveSectionId;
        }
        return currentActive;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9ImNlbnRyYWwiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iODAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjRTBFN0ZGIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiI+QTwvdGV4dD48L3N2Zz4=';

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Team', href: '#team' },
    { label: 'ROI', href: '#roi' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Resources', href: '#resources' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen overflow-x-hidden">
      <SmoothCursor 
        color="#a78bfa"
        size={10}
        showTrail={true}
        glowEffect={true}
        scaleOnClick={true}
        rotateOnMove={true}
        springConfig={{
          damping: 40,
          stiffness: 800,
          mass: 0.6,
          restDelta: 0.001
        }}
      />
      <Header
        logo={logoSvg}
        items={navItems}
        activeHref={activeSection}
        baseColor="#111827"
        pillColor="#4F46E5"
        hoveredPillTextColor="#FFFFFF"
        pillTextColor="#E0E7FF"
      />
      <main ref={mainRef}>
        <Hero />
        <Services />
        <Features />
        <Pricing />
        <Team />
        <ROICalculator />
        <Testimonials />
        <Resources />
      </main>
      <Footer />

      <ChatWidget />
      {isContactModalOpen && <ContactModal onClose={() => setIsContactModalOpen(false)} />}
      <AnimatedNotification 
        autoInterval={4000}
        maxNotifications={3}
        autoDismissTimeout={8000}
      />
    </div>
  );
};

export default App;