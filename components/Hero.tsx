import React from 'react';
import Globe from './Globe';
import ParticleCanvas from './ParticleCanvas';

const Hero: React.FC = () => {
  
  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('open-contact-modal'));
  };
  
  return (
    <section id="home" className="relative min-h-screen flex items-center py-24 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-indigo-900/50 to-gray-900"></div>
            <ParticleCanvas />
        </div>
      <div className="container mx-auto px-6 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-4">
              Innovate. Elevate. Automate with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">AI</span>.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-xl mb-8">
              AIONUS provides the building blocks for the next generation of intelligent applications. Access powerful AI models, orchestration tools, and enterprise-grade integrations.
            </p>
            <a href="#contact" data-magnetic="true" onClick={handleContactClick} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 inline-block hover:shadow-lg hover:shadow-indigo-500/40">
              Get Started &rarr;
            </a>
          </div>
          <div 
            className="w-full h-[600px] lg:h-auto lg:aspect-square relative" 
          >
            <Globe />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;