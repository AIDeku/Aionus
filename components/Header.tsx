import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { DynamicNavigation } from './DynamicNavigation';
import Tooltip from './Tooltip';

const Header = ({
  logo,
  logoAlt = 'Logo',
  items,
  activeHref,
  className = '',
  ease = 'power3.easeOut',
  baseColor = '#fff',
  pillColor = '#060010',
  hoveredPillTextColor = '#060010',
  pillTextColor,
  onMobileMenuClick = () => {},
  initialLoadAnimation = true
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const logoImgRef = useRef(null);
  const logoTweenRef = useRef(null);
  const hamburgerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const menu = mobileMenuRef.current;
    if (menu) gsap.set(menu, { visibility: 'hidden', opacity: 0, scaleY: 1, y: 0 });
    
    if (initialLoadAnimation) {
      if (logoRef.current) {
        gsap.fromTo(logoRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease });
      }
    }
  }, [ease, initialLoadAnimation]);


  const handleLogoEnter = () => {
    if (!logoImgRef.current) return;
    logoTweenRef.current?.kill();
    gsap.set(logoImgRef.current, { rotate: 0 });
    logoTweenRef.current = gsap.to(logoImgRef.current, { rotate: 360, duration: 0.2, ease, overwrite: 'auto' });
  };

  const toggleMobileMenu = () => {
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);
    if (hamburgerRef.current) {
      const lines = hamburgerRef.current.querySelectorAll('.hamburger-line');
      gsap.to(lines[0], { rotation: newState ? 45 : 0, y: newState ? 3 : 0, duration: 0.3, ease });
      gsap.to(lines[1], { rotation: newState ? -45 : 0, y: newState ? -3 : 0, duration: 0.3, ease });
    }
    if (mobileMenuRef.current) {
      if (newState) {
        gsap.set(mobileMenuRef.current, { visibility: 'visible' });
        gsap.fromTo(mobileMenuRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease });
      } else {
        gsap.to(mobileMenuRef.current, { opacity: 0, y: 10, duration: 0.2, ease, onComplete: () => gsap.set(mobileMenuRef.current, { visibility: 'hidden' }) });
      }
    }
    onMobileMenuClick?.();
  };

  const navLinks = items.map(item => ({
    id: item.href,
    label: item.label,
    href: item.href
  }));
  
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (targetId.startsWith('#') && targetId.length > 1) {
      e.preventDefault();
      document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('open-contact-modal'));
  };

  const handleMobileLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === '#contact') {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent('open-contact-modal'));
    } else {
      handleScrollTo(e, href);
    }
    setIsMobileMenuOpen(false);
  };

  const cssVars = {
    ['--base']: baseColor, ['--pill-bg']: pillColor, ['--hover-text']: hoveredPillTextColor,
    ['--pill-text']: pillTextColor, ['--nav-h']: '44px', ['--logo']: '36px',
    ['--pill-pad-x']: '24px', ['--pill-gap']: '3px'
  } as React.CSSProperties;

  return (
    <div className="fixed top-[1em] z-[1000] w-full left-0 md:w-auto md:left-1/2 md:-translate-x-1/2">
      <nav className={`w-full md:w-max flex items-center justify-between md:justify-start box-border px-4 md:px-0 ${className}`} aria-label="Primary" style={cssVars}>
        <Tooltip text="Go to Home">
          <a href={items?.[0]?.href || '#'} data-magnetic="true" aria-label="Home" onMouseEnter={handleLogoEnter} ref={logoRef} className="rounded-full p-1 inline-flex items-center justify-center overflow-hidden" style={{ width: 'var(--nav-h)', height: 'var(--nav-h)', background: 'var(--base, #000)' }}>
            <img src={logo} alt={logoAlt} ref={logoImgRef} className="w-full h-full object-cover block" />
          </a>
        </Tooltip>

        <div className="flex-1 flex justify-end md:justify-start items-center">
            <div className="hidden md:flex items-center ml-2">
              <DynamicNavigation 
                links={navLinks.filter(link => link.href !== '#contact')}
                activeLink={activeHref}
                backgroundColor={baseColor}
                highlightColor={pillColor}
                textColor={pillTextColor}
                activeTextColor={hoveredPillTextColor}
              />
            </div>
            <div data-magnetic="true" className="hidden md:flex items-center ml-2" style={{ height: 'var(--nav-h)', background: 'var(--base, #000)', borderRadius: '9999px', padding: '3px' }}>
                <a href="#contact" onClick={handleContactClick} className="h-full px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full transition-colors text-sm flex items-center justify-center">Contact Us</a>
            </div>
        </div>
        
        <Tooltip text="Open Menu">
          <button ref={hamburgerRef} onClick={toggleMobileMenu} aria-label="Toggle menu" aria-expanded={isMobileMenuOpen} className="md:hidden rounded-full border-0 flex flex-col items-center justify-center gap-1 cursor-pointer p-0 relative" style={{ width: 'var(--nav-h)', height: 'var(--nav-h)', background: 'var(--base, #000)' }}>
            <span className="hamburger-line w-4 h-0.5 rounded origin-center transition-all duration-[10ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]" style={{ background: 'var(--pill-bg, #fff)' }} />
            <span className="hamburger-line w-4 h-0.5 rounded origin-center transition-all duration-[10ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]" style={{ background: 'var(--pill-bg, #fff)' }} />
          </button>
        </Tooltip>
      </nav>

      <div ref={mobileMenuRef} className="md:hidden absolute top-[4em] left-4 right-4 rounded-[27px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] z-[998] origin-top" style={{ ...cssVars, background: 'var(--base, #f0f0f0)' }}>
        <ul className="list-none m-0 p-[3px] flex flex-col gap-[3px]">
          {items.map(item => (
            <li key={item.href}>
              <a href={item.href} className="block py-3 px-4 text-[16px] font-medium rounded-[50px] transition-all duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)]" style={{ background: 'var(--pill-bg, #fff)', color: 'var(--pill-text, #fff)' }} onClick={(e) => handleMobileLinkClick(e, item.href)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Header;
