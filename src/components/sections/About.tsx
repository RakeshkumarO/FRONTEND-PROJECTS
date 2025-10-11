import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from '../../utils/motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={staggerContainer(0.3, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={fadeIn('right', 'tween', 0.2, 1)}>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">About Rakesh</h2>
            <p className="text-slate-300 mb-4 leading-relaxed">
              We are a passionate team of designers, developers, and strategists dedicated to building exceptional digital experiences. Our mission is to combine creativity with technology to help businesses thrive in the digital landscape.
            </p>
            <p className="text-slate-300 leading-relaxed">
              From startups to established enterprises, we partner with clients to create websites and applications that are not only visually stunning but also highly functional and user-friendly.
            </p>
          </motion.div>
          <motion.div 
            variants={fadeIn('left', 'tween', 0.2, 1)}
            className="rounded-lg overflow-hidden shadow-2xl shadow-secondary/20"
          >
            <img
              src="https://picsum.photos/1200/800"
              alt="Abstract technology"
              className="w-full h-64 md:h-80 lg:h-96 object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
