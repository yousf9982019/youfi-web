import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const Story: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="story" className="py-32 relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        <div className="relative order-2 lg:order-1">
           {/* Abstract Representation of Stanford/Silicon Valley */}
           <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="glass-panel h-64 rounded-2xl border border-slate-700 flex items-end p-6">
                 <span className="text-4xl font-display font-bold text-white/20">S.V.</span>
              </div>
              <div className="glass-panel h-64 rounded-2xl border border-slate-700 bg-gradient-to-br from-blue-900/20 to-transparent translate-y-8 flex items-end p-6">
                 <span className="text-4xl font-display font-bold text-white/20">G.S.B.</span>
              </div>
           </div>
           {/* Decorative elements */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-900/20 blur-3xl -z-10" />
        </div>

        <motion.div 
          className="order-1 lg:order-2 space-y-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="space-y-2">
             <h4 className="text-blue-400 font-bold uppercase tracking-widest text-sm">
               {t('Our Origin', '品牌起源')}
             </h4>
             <h2 className="text-4xl md:text-5xl font-display font-bold">
                {t('Born in Silicon Valley.', '诞生于硅谷，')} <br/>
                {t('Built by Conviction.', '源于信念。')}
             </h2>
          </div>

          <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
            <p>
              {t(
                'YouFi began in a classroom at Stanford Business School. We saw that professional knowledge was held by a few institutions, while ordinary investors were left with outdated tools.',
                'YouFi 诞生在硅谷，在斯坦福商学院的一间教室里。一群来自华尔街、硅谷工程与全球金融市场的创业者看到：专业知识掌握在少数机构手中，普通投资者被拒之门外。'
              )}
            </p>
            <p>
              {t(
                'We believe a simpler, more open, and transparent market should exist.',
                '我们相信，一个更开放、更简单、更透明的市场应该存在。'
              )}
              <br/>
              <span className="italic text-slate-400">"You + Finance = YouFi"</span>
            </p>
            <p className="font-medium text-white">
              {t(
                'We are returning financial power to every "You".',
                '我们把金融的力量还给每一个“你”。'
              )}
            </p>
          </div>

          <div className="pt-4">
            <blockquote className="border-l-4 border-blue-500 pl-6 py-2">
              <p className="text-xl md:text-2xl font-display font-bold text-white mb-2">
                {t('"For U.S. Options, Choose You."', '"美股期权，就选你。"')}
              </p>
              <footer className="text-sm text-slate-500">
                — {t('The YouFi Manifesto', 'YouFi 宣言')}
              </footer>
            </blockquote>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Story;