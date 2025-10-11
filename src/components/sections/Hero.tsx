import React from 'react';
import { motion } from 'framer-motion';
import EarthCanvas from '../canvas/Earth';
import { staggerContainer, fadeIn } from '../../utils/motion';

interface HeroProps {
  setIsCursorVisible: (isVisible: boolean) => void;
}

const Hero: React.FC<HeroProps> = ({ setIsCursorVisible }) => {
  const headline = "Forge Your Digital Universe.";

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-[-1]">
        <EarthCanvas />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent z-0"></div>

      <motion.div 
        variants={staggerContainer(0.1, 0.2)}
        initial="hidden"
        animate="show"
        className="relative z-10 p-4"
      >
        <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tighter [text-shadow:_0_4px_8px_rgb(0_0_0_/_40%)]">
          {headline.split(" ").map((word, index) => (
            <motion.span
              key={index}
              className="inline-block"
              variants={fadeIn('down', 'spring', index * 0.1, 0.75)}
            >
              {word}&nbsp;
            </motion.span>
          ))}
        </motion.h1>
        <motion.p 
          variants={fadeIn('up', 'tween', 0.5, 0.8)}
          className="max-w-3xl mx-auto text-lg md:text-xl text-slate-200 mb-10 [text-shadow:_0_2px_4px_rgb(0_0_0_/_50%)]"
        >
          We craft stunning, high-performance web and 3D experiences that captivate and convert.
        </motion.p>
        <motion.div 
          variants={fadeIn('up', 'tween', 0.7, 0.8)}
          onMouseEnter={() => setIsCursorVisible(false)}
          onMouseLeave={() => setIsCursorVisible(true)}
        >
          <a 
            href="#portfolio"
            className="inline-block bg-primary hover:bg-blue-500 text-white font-bold py-4 px-10 text-lg rounded-full transition-transform duration-300 hover:scale-105 shadow-lg shadow-primary/30"
          >
            See Our Work
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
