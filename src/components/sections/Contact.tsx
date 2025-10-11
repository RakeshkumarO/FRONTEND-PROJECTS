import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ShineButton from '../ui/ShineButton';
import { staggerContainer, fadeIn, textVariant } from '../../utils/motion';

interface ContactProps {
  setIsCursorVisible: (isVisible: boolean) => void;
}

const Contact: React.FC<ContactProps> = ({ setIsCursorVisible }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ message: string; type: 'success' | 'error' | '' }>({ message: '', type: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus({ message: 'Please fill out all fields.', type: 'error' });
      setTimeout(() => setSubmitStatus({ message: '', type: '' }), 3000);
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus({ message: '', type: '' });

    // Simulate sending the form data
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus({ message: "Thank you! Your message has been sent.", type: 'success' });
      setFormData({ name: '', email: '', message: '' });
      
      // Clear message after 5 seconds
      setTimeout(() => setSubmitStatus({ message: '', type: '' }), 5000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-20 sm:py-32 bg-slate-900/50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-12"
        >
          <motion.h2 variants={textVariant()} className="text-3xl sm:text-4xl font-bold text-white">Get In Touch</motion.h2>
          <motion.p variants={fadeIn('', 'tween', 0.2, 1)} className="text-slate-400 mt-4 max-w-2xl mx-auto">Have a project in mind? We'd love to hear from you.</motion.p>
        </motion.div>
        <motion.div
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            <motion.div variants={fadeIn('up', 'tween', 0.2, 1)}>
              <label htmlFor="name" className="sr-only">Name</label>
              <input 
                type="text" 
                name="name" 
                id="name" 
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary" 
              />
            </motion.div>
            <motion.div variants={fadeIn('up', 'tween', 0.3, 1)}>
              <label htmlFor="email" className="sr-only">Email</label>
              <input 
                type="email" 
                name="email" 
                id="email" 
                placeholder="Your Email" 
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary" 
              />
            </motion.div>
            <motion.div variants={fadeIn('up', 'tween', 0.4, 1)}>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea 
                name="message" 
                id="message" 
                rows={4} 
                placeholder="Your Message" 
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary"
              ></textarea>
            </motion.div>
            
            {submitStatus.message && (
              <div className={`text-center p-2 rounded-md ${submitStatus.type === 'success' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                {submitStatus.message}
              </div>
            )}

            <motion.div 
              variants={fadeIn('up', 'tween', 0.5, 1)} 
              className="text-center"
              onMouseEnter={() => setIsCursorVisible(false)}
              onMouseLeave={() => setIsCursorVisible(true)}
            >
              <ShineButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </ShineButton>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
