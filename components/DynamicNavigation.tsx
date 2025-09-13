import React, { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";

export interface DynamicNavigationProps {
  links: {
    id: string;
    label: string;
    href: string;
    icon?: React.ReactNode;
  }[];
  backgroundColor?: string;
  textColor?: string;
  activeTextColor?: string;
  highlightColor?: string;
  glowIntensity?: number;
  className?: string;
  onLinkClick?: (id: string) => void;
  activeLink?: string;
  enableRipple?: boolean;
}

export const DynamicNavigation: React.FC<DynamicNavigationProps> = ({
  links,
  backgroundColor = '#111827',
  textColor = '#E0E7FF',
  activeTextColor = '#FFFFFF',
  highlightColor = '#4F46E5',
  glowIntensity = 5,
  className,
  onLinkClick,
  activeLink,
  enableRipple = true,
}) => {
  const navRef = useRef<HTMLElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(
    activeLink || (links.length > 0 ? links[0].id : null)
  );

  const updateHighlightPosition = (id?: string) => {
    if (!navRef.current || !highlightRef.current) return;

    const targetId = id || active;
    const linkElement = navRef.current.querySelector(
      `#nav-item-${targetId}`
    );
    if (!linkElement) {
        highlightRef.current.style.opacity = '0';
        return;
    };

    const { left, width } = linkElement.getBoundingClientRect();
    const navRect = navRef.current.getBoundingClientRect();

    highlightRef.current.style.opacity = '1';
    highlightRef.current.style.transform = `translateX(${left - navRect.left}px)`;
    highlightRef.current.style.width = `${width}px`;
  };

  const createRipple = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!enableRipple) return;

    const button = event.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - diameter / 2}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - diameter / 2}px`;
    circle.classList.add( "absolute", "bg-white", "rounded-full", "pointer-events-none", "opacity-30", "animate-ripple" );

    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  };

  const handleLinkClick = (
    link: { id: string; href: string },
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    if (enableRipple) {
      createRipple(event);
    }
    setActive(link.id);
    
    const targetElement = document.querySelector(link.href);
    if(targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (onLinkClick) {
      onLinkClick(link.id);
    }
  };

  useEffect(() => {
    updateHighlightPosition();
    const handleResize = () => updateHighlightPosition();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [active, links]);

  useEffect(() => {
    if (activeLink && activeLink !== active) {
      setActive(activeLink);
    }
  }, [activeLink]);

  const glowClass = `shadow-[0_0_${glowIntensity * 2}px_1px_rgba(79,70,229,0.4)]`;

  return (
    <nav
      ref={navRef}
      onMouseLeave={() => updateHighlightPosition()}
      className={cn(
        `relative rounded-full backdrop-blur-md border border-gray-700/50 
        shadow-lg transition-all duration-300 p-1`,
        glowClass,
        className
      )}
      style={{
        backgroundColor: backgroundColor,
      }}
    >
      <div
        ref={highlightRef}
        className={cn(
          `absolute top-1 bottom-1 left-0 h-auto rounded-full transition-all 
          duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] z-0`
        )}
        style={{
          backgroundColor: highlightColor,
        }}
      ></div>

      <ul className="flex justify-between items-center gap-1 relative z-10">
        {links.map((link) => (
          <li
            key={link.id}
            className="flex-1 rounded-full"
            id={`nav-item-${link.id}`}
            onMouseEnter={() => updateHighlightPosition(link.id)}
            data-magnetic="true"
          >
            <a
              href={link.href}
              className={cn(
                `flex items-center justify-center h-9 text-sm
                rounded-full font-medium transition-colors duration-300
                relative overflow-hidden px-5 whitespace-nowrap`
              )}
              style={{
                  color: active === link.id ? activeTextColor : textColor
              }}
              onClick={(e) => handleLinkClick(link, e)}
            >
              <span>{link.label}</span>
            </a>
          </li>
        ))}
      </ul>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
        .animate-ripple {
          animation: ripple 0.6s linear;
        }
      `,
        }}
      />
    </nav>
  );
};

export default DynamicNavigation;