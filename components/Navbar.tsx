import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-panel py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg font-display">
            Y
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-white group-hover:text-blue-300 transition-colors">
            YouFi
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            {t('Why YouFi', '为什么选择 YouFi')}
          </a>
          <a href="#ai" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            {t('AI Blueprint', 'AI 蓝图')}
          </a>
          <a href="#story" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            {t('Our Story', '品牌故事')}
          </a>
          <a href="#community" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            {t('Community', '社区')}
          </a>
        </div>

        {/* CTA & Language */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={toggleLanguage}
            className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-xs font-medium uppercase border border-slate-700 rounded-md px-2 py-1"
          >
            <Globe size={12} />
            {language === 'en' ? 'EN' : '中文'}
          </button>

          <div className="h-4 w-[1px] bg-slate-700 mx-1"></div>

          <button className="text-sm font-medium text-white hover:text-blue-300 transition-colors">
            {t('Log In', '登录')}
          </button>
          <button className="bg-white text-youfi-dark px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-50 transition-all transform hover:scale-105 flex items-center gap-2">
            {t('Get Early Access', '抢先体验')} <ArrowRight size={16} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <button 
            onClick={toggleLanguage}
            className="text-white text-sm font-bold"
          >
            {language === 'en' ? 'CN' : 'EN'}
          </button>
          <button 
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 glass-panel border-t border-slate-800 p-6 md:hidden flex flex-col gap-4 animate-fade-in shadow-2xl">
          <a href="#features" className="text-lg font-medium text-slate-300" onClick={() => setIsMobileMenuOpen(false)}>
            {t('Why YouFi', '为什么选择 YouFi')}
          </a>
          <a href="#ai" className="text-lg font-medium text-slate-300" onClick={() => setIsMobileMenuOpen(false)}>
             {t('AI Blueprint', 'AI 蓝图')}
          </a>
          <a href="#story" className="text-lg font-medium text-slate-300" onClick={() => setIsMobileMenuOpen(false)}>
             {t('Our Story', '品牌故事')}
          </a>
          <button className="bg-blue-600 text-white w-full py-3 rounded-xl font-bold mt-2">
             {t('Get Early Access', '抢先体验')}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;