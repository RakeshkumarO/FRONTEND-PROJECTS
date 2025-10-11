import React from 'react';
import { motion } from 'framer-motion';
import { Code, Paintbrush, TrendingUp } from 'lucide-react';
import { staggerContainer, fadeIn, textVariant } from '../../utils/motion';

interface Service {
  icon: typeof Code;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Code,
    title: 'Web Development',
    description: 'Building responsive, high-performance websites and web applications using modern technologies.'
  },
  {
    icon: Paintbrush,
    title: 'UI/UX Design',
    description: 'Creating intuitive and beautiful user interfaces that provide an exceptional user experience.'
  },
  {
    icon: TrendingUp,
    title: 'SEO Optimization',
    description: 'Improving your website’s visibility on search engines to attract more organic traffic.'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 sm:py-32 bg-slate-900/50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-12"
        >
          <motion.h2 variants={textVariant()} className="text-3xl sm:text-4xl font-bold text-white">Our Services</motion.h2>
          <motion.p variants={fadeIn('', 'tween', 0.2, 1)} className="text-slate-400 mt-4 max-w-2xl mx-auto">We offer a complete suite of services to bring your digital vision to life.</motion.p>
        </motion.div>
        <motion.div 
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8" 
          style={{ perspective: 1000 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={fadeIn('up', 'spring', index * 0.2, 0.75)}
              className="group bg-slate-800/50 p-8 rounded-lg border border-slate-700 text-center"
              whileHover={{
                scale: 1.05,
                rotateY: -10,
                boxShadow: "0px 0px 30px rgba(59, 130, 246, 0.5), 0px 0px 60px rgba(59, 130, 246, 0.3)",
                borderColor: "#3b82f6"
              }}
            >
              <div className="inline-block p-4 bg-secondary/10 rounded-full mb-4 transition-colors duration-300 group-hover:bg-primary/10">
                <service.icon className="text-secondary transition-colors duration-300 group-hover:text-primary" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-slate-400">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
