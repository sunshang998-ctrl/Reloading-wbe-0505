import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_SLIDES } from '../../data';

export const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slidesCount = HERO_SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slidesCount);
  }, [slidesCount]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slidesCount) % slidesCount);
  }, [slidesCount]);

  // 自动轮播：每 5 秒切换一次，使用 useCallback 防止不必要的重渲染
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section id="首页" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0 bg-white">
        <AnimatePresence initial={false}>
          <motion.img
            key={currentIndex}
            src={HERO_SLIDES[currentIndex].image}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
            fetchPriority={currentIndex === 0 ? "high" : "auto"}
            loading={currentIndex === 0 ? "eager" : "lazy"}
          />
        </AnimatePresence>
        {/* 移除了白色的遮罩层以提升背景图的清晰度和色彩还原度 */}
      </div>

      <div className="relative z-10 text-center text-white px-6 pointer-events-none mt-12 md:mt-0 w-full max-w-[90vw] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <h1 className="text-[28px] md:text-[56px] lg:text-[72px] xl:text-[88px] font-display font-black uppercase leading-[1.1] mb-6 drop-shadow-xl tracking-normal opacity-95 whitespace-nowrap overflow-visible">
              {HERO_SLIDES[currentIndex].title}
            </h1>
            <div className="w-16 md:w-24 h-[1px] bg-white/70 mx-auto mb-6" />
            <p className="text-[12px] md:text-[14px] uppercase tracking-[0.6em] md:tracking-[0.8em] font-light text-white/90 drop-shadow-md ml-[0.6em] md:ml-[0.8em]">
              {HERO_SLIDES[currentIndex].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-20 flex gap-2">
        {/* Prev Button */}
        <button 
          onClick={prevSlide} 
          className="group flex items-center justify-center w-12 h-12 focus:outline-none relative"
        >
          <span className="absolute block w-4 h-[2px] bg-white -rotate-45 origin-left -translate-x-1 transition-transform duration-300 group-hover:-translate-x-2 drop-shadow-md" />
          <span className="absolute block w-4 h-[2px] bg-white rotate-45 origin-left -translate-x-1 transition-transform duration-300 group-hover:-translate-x-2 drop-shadow-md" />
        </button>
        {/* Next Button */}
        <button 
          onClick={nextSlide} 
          className="group flex items-center justify-center w-12 h-12 focus:outline-none relative"
        >
          <span className="absolute block w-4 h-[2px] bg-white -rotate-45 origin-right translate-x-1 transition-transform duration-300 group-hover:translate-x-2 drop-shadow-md" />
          <span className="absolute block w-4 h-[2px] bg-white rotate-45 origin-right translate-x-1 transition-transform duration-300 group-hover:translate-x-2 drop-shadow-md" />
        </button>
      </div>
    </section>
  );
};
