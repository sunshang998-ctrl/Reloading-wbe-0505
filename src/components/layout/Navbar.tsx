import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT_EMAIL, CONTACT_PHONE, NAV_LINKS } from '../../data';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6 md:py-12'}`}>
      <div className="w-full px-8 md:px-12 flex justify-end items-center">
        <button 
          onClick={() => setIsMenuOpen((prev) => !prev)} 
          className="group relative z-50 flex flex-col items-end justify-center w-12 h-12 gap-[6px] focus:outline-none"
        >
          <span className="sr-only">Toggle Menu</span>
          <span 
            className={`block h-[2px] transition-all duration-300 ease-in-out ${
              isMenuOpen ? 'w-8 rotate-45 translate-y-[8px] bg-brand-dark' : `w-8 group-hover:w-6 ${isScrolled ? 'bg-brand-dark' : 'bg-white'}`
            }`}
          />
          <span 
            className={`block h-[2px] transition-all duration-300 ease-in-out ${
              isMenuOpen ? 'w-0 opacity-0 bg-brand-dark' : `w-6 group-hover:w-8 ${isScrolled ? 'bg-brand-dark' : 'bg-white'}`
            }`}
          />
          <span 
            className={`block h-[2px] transition-all duration-300 ease-in-out ${
              isMenuOpen ? 'w-8 -rotate-45 -translate-y-[8px] bg-brand-dark' : `w-8 group-hover:w-6 ${isScrolled ? 'bg-brand-dark' : 'bg-white'}`
            }`}
          />
        </button>
      </div>

      {/* Unified Fullscreen Menu (PC & Mobile) */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            />
            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-full max-w-sm bg-white z-50 shadow-2xl p-10 flex flex-col gap-8"
            >
              <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-6">
                <span className="font-display font-bold text-xl tracking-widest">重载空间研究室</span>
                <button 
                  onClick={() => setIsMenuOpen(false)} 
                  className="group flex flex-col items-center justify-center w-12 h-12 focus:outline-none relative"
                >
                  <span className="absolute block w-8 h-[2px] bg-brand-dark rotate-45 transition-transform duration-300 group-hover:rotate-[135deg]" />
                  <span className="absolute block w-8 h-[2px] bg-brand-dark -rotate-45 transition-transform duration-300 group-hover:-rotate-[135deg]" />
                </button>
              </div>
              <div className="flex flex-col gap-8 mt-8">
                {NAV_LINKS.map((item, index) => (
                  <motion.a
                    key={item}
                    href={location.pathname === '/' ? `#${item}` : `/#${item}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                    onClick={() => setIsMenuOpen(false)}
                    className={`group relative text-brand-dark text-3xl md:text-4xl font-bold uppercase tracking-widest transition-colors w-max`}
                  >
                    {item}
                    <span className="absolute -bottom-2 left-0 w-0 h-[3px] bg-brand-dark transition-all duration-300 group-hover:w-full"></span>
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto pt-10 border-t border-gray-100">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-4 font-bold">联系信息</p>
                <p className="text-sm text-gray-600 mb-2">{CONTACT_EMAIL}</p>
                <p className="text-sm text-gray-600">{CONTACT_PHONE}</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
