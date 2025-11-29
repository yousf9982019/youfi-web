import React from 'react';
import { Twitter, Linkedin, Instagram, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold font-display">Y</div>
               <span className="text-2xl font-bold font-display text-white">YouFi</span>
            </div>
            <p className="text-slate-400 text-lg mb-6 max-w-sm">
              {t('Trade Smart. Feel Free.', '智能交易，自由随心。')}<br/>
              {t('The next generation options platform built for every investor.', '下一代美股期权平台，为每一个投资者而建。')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-all">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">{t('Platform', '平台')}</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('Options Trading', '期权交易')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('Strategy Builder', '策略构建器')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('Pricing', '收费标准')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('Paper Trading', '模拟盘')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">{t('Company', '公司')}</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('About Us', '关于我们')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('Careers', '加入我们')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('Manifesto', '品牌宣言')}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">{t('Contact', '联系方式')}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-2 text-slate-500 text-sm">
             <Globe size={16} />
             <span>{t('English (US)', '简体中文')}</span>
           </div>
           
           <div className="text-center md:text-right">
              <p className="text-slate-500 text-xs mb-2">
                © 2024 YouFi Inc. All rights reserved. 
              </p>
              <p className="text-slate-600 text-[10px] max-w-xl">
                {t(
                  'Options trading involves significant risk and is not suitable for all investors.',
                  '期权交易具有重大风险，并不适合所有投资者。'
                )}
                <br/>
                <span className="font-medium text-slate-500">下一代美股期权平台，为每一个投资者而建。</span>
              </p>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;