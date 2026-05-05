import { useState, useCallback, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_LABEL, CONTACT_WECHAT_CS, CONTACT_WECHAT_OFFICIAL, NAV_LINKS } from '../../data';

interface SocialDropdownProps {
  name: string;
  label: string;
  activeSocial: string | null;
  onToggle: (name: string) => void;
  children: ReactNode;
}

const SocialDropdown = ({ name, label, activeSocial, onToggle, children }: SocialDropdownProps) => (
  <li className="relative">
    <button 
      onClick={() => onToggle(name)}
      className="w-full text-left text-white/70 text-sm hover:text-white transition-colors tracking-[0.1em] flex items-center justify-between focus:outline-none"
      aria-expanded={activeSocial === name}
    >
      {label}
      <span className="text-white/30 text-xs">{activeSocial === name ? '-' : '+'}</span>
    </button>
    <AnimatePresence>
      {activeSocial === name && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden"
        >
          <div className="pt-3 pb-1 pl-4 border-l border-white/10 mt-2 flex flex-col gap-2">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </li>
);

export const Footer = () => {
  const [activeSocial, setActiveSocial] = useState<string | null>(null);
  const location = useLocation();

  const toggleSocial = useCallback((name: string) => {
    setActiveSocial((prev) => prev === name ? null : name);
  }, []);

  return (
    <footer id="联系我们" className="bg-brand-dark pt-32 pb-12 px-6 lg:px-12 text-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-32">
          
          {/* Logo Area - Takes up 7 columns out of 12 on large screens */}
          <div className="lg:col-span-7 flex flex-col justify-center items-center h-full">
            <div className="flex items-center gap-8 md:gap-12 -ml-8 md:-ml-16">
              <img 
                src="/logo.jpg" 
                alt="99 / O STUDIO Logo" 
                className="w-full max-w-[200px] lg:max-w-[280px] h-auto object-contain object-center mix-blend-screen opacity-90 invert grayscale"
              />
              {/* 新增的 GIF 动图位置 */}
              <img 
                src="/animation.gif" 
                alt="Dynamic Element" 
                className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 object-contain opacity-80 mix-blend-lighten grayscale"
              />
            </div>
          </div>

          {/* Info Area - Takes up 5 columns */}
          <div className="lg:col-span-5 flex flex-col justify-between mt-8 lg:mt-0 h-full">
            {/* Top Row: Navigation & Contact side by side */}
            <div className="grid grid-cols-2 gap-12 lg:gap-8">
              {/* Navigation */}
              <div>
                <h4 className="font-display font-black text-sm mb-6 uppercase tracking-[0.2em] text-white/40 border-b border-white/10 pb-4">Navigation</h4>
                <ul className="space-y-3">
                  {NAV_LINKS.map((item) => (
                    <li key={item}>
                      <a href={location.pathname === '/' ? `#${item}` : `/#${item}`} className="text-white/70 text-sm hover:text-white transition-colors tracking-[0.1em]">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact / Extra Links */}
              <div>
                <h4 className="font-display font-black text-sm mb-6 uppercase tracking-[0.2em] text-white/40 border-b border-white/10 pb-4">Contact Us</h4>
                <ul className="space-y-4">
                  <SocialDropdown name="wechat" label="微信" activeSocial={activeSocial} onToggle={toggleSocial}>
                    <span className="text-white/50 text-xs tracking-wider">官方公众号:</span>
                    <span className="text-white/90 text-sm tracking-wider">{CONTACT_WECHAT_OFFICIAL}</span>
                    <span className="text-white/50 text-xs tracking-wider mt-2">联系客服:</span>
                    <span className="text-white/90 text-sm tracking-wider">{CONTACT_WECHAT_CS}</span>
                  </SocialDropdown>

                  <SocialDropdown name="email" label="邮件" activeSocial={activeSocial} onToggle={toggleSocial}>
                    <span className="text-white/50 text-xs tracking-wider">邮箱地址:</span>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/90 text-sm hover:underline tracking-wider">{CONTACT_EMAIL}</a>
                  </SocialDropdown>

                  <SocialDropdown name="phone" label="电话" activeSocial={activeSocial} onToggle={toggleSocial}>
                    <span className="text-white/50 text-xs tracking-wider">联系号码:</span>
                    <a href={`tel:${CONTACT_PHONE}`} className="text-white/90 text-sm hover:underline tracking-wider">{CONTACT_PHONE_LABEL}</a>
                  </SocialDropdown>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-[11px] uppercase tracking-widest">
            © 2025 RELOADING ARC' STUDIO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/40 text-[11px] uppercase tracking-widest hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 text-[11px] uppercase tracking-widest hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
