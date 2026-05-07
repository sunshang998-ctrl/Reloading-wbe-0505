import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data';

export const Portfolio = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const projectsCount = PROJECTS.length;

  // 自动轮换逻辑
  useEffect(() => {
    if (projectsCount <= 4 || isHovered) return;

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % projectsCount);
    }, 3000); // 3秒轮换一次

    return () => clearInterval(timer);
  }, [projectsCount, isHovered]);

  // 截取当前需要展示的 4 个项目
  const displayProjects = useMemo(() => {
    if (projectsCount <= 4) return PROJECTS;
    const items: typeof PROJECTS = [];
    for (let i = 0; i < 4; i++) {
      items.push(PROJECTS[(startIndex + i) % projectsCount]);
    }
    return items;
  }, [projectsCount, startIndex]);

  return (
    <section id="作品集" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[2px] bg-brand-brown" />
            </div>
            <h2 className="text-5xl md:text-6xl text-brand-dark">Portfolio</h2>
          </div>

          <div className="w-full md:w-auto flex justify-end">
            <Link to="/gallery" title="点击进入详细作品页面">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                className="px-10 py-3 rounded-full bg-white text-brand-dark text-xs md:text-sm tracking-[0.2em] font-bold hover:opacity-90 transition-opacity duration-300"
              >
                All
              </motion.button>
            </Link>
          </div>
        </div>

        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence mode="popLayout">
            {displayProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover="hover"
                transition={{ duration: 0.4 }}
                className="group relative aspect-square overflow-hidden cursor-pointer"
              >
                <motion.img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  variants={{
                    hover: { scale: 1.1, y: -20 }
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <motion.div 
                  variants={{
                    hover: { opacity: 1 }
                  }}
                  initial={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 bg-black/60 flex flex-col justify-end p-8"
                >
                  <motion.p 
                    variants={{
                      hover: { opacity: 1, y: 0 }
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="text-brand-brown text-xs uppercase tracking-widest font-bold mb-2"
                  >
                    {project.category}
                  </motion.p>
                  <motion.h3 
                    variants={{
                      hover: { opacity: 1, y: 0 }
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="text-white text-2xl font-bold"
                  >
                    {project.title}
                  </motion.h3>
                  {/* Button that opens external link */}
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white hover:opacity-70 transition-opacity"
                    >
                      <span className="w-8 h-[1px] bg-white"></span>
                      VIEW PROJECT
                    </a>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
