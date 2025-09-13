import React, { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

interface CustomCursorProps {
  isActive: boolean;
}

const CustomCursor: React.FC<CustomCursorProps> = ({ isActive }) => {
  const [position, setPosition] = useState({ x: -100, y: -100 }); // Start off-screen

  useEffect(() => {
    const updateMousePosition = (ev: MouseEvent) => {
      setPosition({ x: ev.clientX, y: ev.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <div
      className={cn(
        'fixed w-2.5 h-2.5 rounded-full bg-indigo-400 pointer-events-none z-[9999] transition-opacity duration-300',
        'transform -translate-x-1/2 -translate-y-1/2',
        isActive ? 'opacity-100' : 'opacity-0'
      )}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    />
  );
};

export default CustomCursor;
