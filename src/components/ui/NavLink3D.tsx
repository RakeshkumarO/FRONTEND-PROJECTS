import React from 'react';
import { motion } from 'framer-motion';

interface NavLink3DProps {
  href: string;
  label: string;
  onClick?: () => void;
}

const NavLink3D: React.FC<NavLink3DProps> = ({ href, label, onClick }) => {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      whileHover="hover"
      initial="rest"
      animate="rest" // Explicitly animate to rest state
      className="relative block px-3 py-2 text-base font-medium"
      style={{ perspective: 800 }}
    >
      {/* The main text that lifts and changes color */}
      <motion.span
        className="relative z-10 text-slate-300"
        variants={{
          rest: { y: 0 },
          hover: { y: -5, color: '#ffffff' },
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 20,
        }}
      >
        {label}
      </motion.span>
      
      {/* The 3D background plane */}
      <motion.div
        className="absolute inset-0 bg-slate-800/70 rounded-md"
        variants={{
          rest: { opacity: 0, rotateX: 0, y: 0, scale: 0.95 },
          hover: { opacity: 1, rotateX: 15, y: 4, scale: 1, boxShadow: '0 8px 20px rgba(0,0,0,0.25)' },
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 20,
        }}
      />
    </motion.a>
  );
};

export default NavLink3D;
