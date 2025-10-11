import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import ShineButton from './ui/ShineButton';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
];

interface HeaderProps {
  setIsCursorVisible: (isVisible: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setIsCursorVisible }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-lg border-b border-slate-800' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="text-2xl font-bold text-white">Rakesh</a>
          
          <nav 
            className="hidden md:flex items-center space-x-1"
            onMouseEnter={() => setIsCursorVisible(false)}
            onMouseLeave={() => {
              setHoveredLink(null);
              setIsCursorVisible(true);
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.href)}
                className="relative px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {hoveredLink === link.href && (
                  <motion.div
                    layoutId="active-nav-link"
                    className="absolute inset-0 bg-primary/30 rounded-full shadow-[0_0_2.5rem_theme(colors.primary)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          <div 
            className="hidden md:block"
            onMouseEnter={() => setIsCursorVisible(false)}
            onMouseLeave={() => setIsCursorVisible(true)}
          >
            <ShineButton>Get Started</ShineButton>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-background/95 pb-4">
          <nav className="flex flex-col items-center space-y-2 pt-2">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-slate-300 hover:text-white transition-colors text-lg w-full text-center py-2 rounded-md"
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: 'rgba(59, 130, 246, 0.2)',
                  boxShadow: '0 0 2rem rgba(59, 130, 246, 0.8)'
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                {link.label}
              </motion.a>
            ))}
            <div 
              className="pt-4"
              onMouseEnter={() => setIsCursorVisible(false)}
              onMouseLeave={() => setIsCursorVisible(true)}
            >
              <ShineButton>Get Started</ShineButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
