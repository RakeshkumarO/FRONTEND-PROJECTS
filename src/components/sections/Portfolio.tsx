import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeIn, textVariant } from '../../utils/motion';

const portfolioItems = [
  { id: 1, title: 'AI Data Visualization', category: 'Web Application', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop', video: 'https://videos.pexels.com/video-files/3209828/3209828-hd_1280_720_25fps.mp4' },
  { id: 2, title: 'Fintech Mobile App', category: 'UI/UX Design', img: 'https://images.unsplash.com/photo-1587440871875-191322ee64b0?q=80&w=2071&auto=format&fit=crop', video: 'https://videos.pexels.com/video-files/7578544/7578544-hd_1280_720_30fps.mp4' },
  { id: 3, title: 'Creative Branding', category: 'Branding & Motion', img: 'https://picsum.photos/id/1015/2070/1200', video: 'https://videos.pexels.com/video-files/853875/853875-hd_1280_720_24fps.mp4' },
  { id: 4, title: 'SaaS Platform Dev', category: 'Full-Stack Development', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop', video: 'https://videos.pexels.com/video-files/5997753/5997753-hd_1280_720_25fps.mp4' },
];

const Portfolio: React.FC = () => {
  const videoRefs = React.useRef<(HTMLVideoElement | null)[]>([]);

  const handleMouseEnter = (index: number) => {
    const video = videoRefs.current[index];
    if (video && video.readyState >= 3) { // HAVE_FUTURE_DATA
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Error attempting to play video:", error);
        });
      }
    }
  };

  const handleMouseLeave = (index: number) => {
    const video = videoRefs.current[index];
    if (video) {
      video.pause();
      video.currentTime = 0; // Reset video to the start
    }
  };

  return (
    <section id="portfolio" className="py-20 sm:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-12"
        >
          <motion.h2 variants={textVariant()} className="text-3xl sm:text-4xl font-bold text-white">Our Work</motion.h2>
          <motion.p variants={fadeIn('', 'tween', 0.2, 1)} className="text-slate-400 mt-4 max-w-2xl mx-auto">A glimpse into the innovative solutions we've delivered.</motion.p>
        </motion.div>
        <motion.div 
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8" style={{ perspective: 1200 }}
        >
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
              className="group relative overflow-hidden rounded-lg shadow-lg shadow-slate-900/50 aspect-video"
              whileHover={{
                scale: 1.03,
                rotateX: -8,
                boxShadow: "0px 0px 50px rgba(59, 130, 246, 0.7)",
                zIndex: 20
              }}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={() => handleMouseLeave(index)}
            >
              <video
                ref={el => videoRefs.current[index] = el}
                poster={item.img}
                className="absolute top-0 left-0 w-full h-full object-cover"
                loop
                muted
                playsInline
                preload="metadata"
              >
                <source src={item.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-slate-300">{item.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
