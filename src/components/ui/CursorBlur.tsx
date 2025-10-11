import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CursorBlurProps {
  colorClass: string;
  isVisible: boolean;
}

const CursorBlur: React.FC<CursorBlurProps> = ({ colorClass, isVisible }) => {
  const [position, setPosition] = useState({ x: -256, y: -256 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <motion.div
      className={`hidden md:block fixed top-0 left-0 w-64 h-64 ${colorClass} rounded-full filter blur-3xl pointer-events-none z-0 transition-colors duration-500 ease-in-out`}
      animate={{
        x: position.x - 128, // Offset by half the width/height
        y: position.y - 128,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{
        x: { type: 'spring', stiffness: 200, damping: 30, mass: 0.5 },
        y: { type: 'spring', stiffness: 200, damping: 30, mass: 0.5 },
        opacity: { duration: 0.2, ease: 'easeInOut' }
      }}
    />
  );
};

export default CursorBlur;
