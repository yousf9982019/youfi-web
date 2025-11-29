import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Shield, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left: Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 text-xs font-semibold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            {t('Born in Silicon Valley', '源自硅谷 • 斯坦福')}
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight">
            {t('The Future of ', '美股期权的')} <br />
            <span className="text-gradient-brand">
              {t('U.S. Options', '未来')}
            </span>.
          </h1>
          
          <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
            {t(
              'Built by Stanford entrepreneurs to empower every investor. Smart AI insights, zero commissions, and institutional-grade transparency.',
              '下一代美股期权平台，为每一个投资者而建。斯坦福创业团队打造，AI驱动智能洞察，零佣金，机构级透明度。'
            )}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2">
              {t('Start Trading', '开始交易')}
              <TrendingUp size={20} />
            </button>
            <button className="glass-panel hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
              {t('View Demo', '查看演示')}
            </button>
          </div>

          <div className="pt-8 flex items-center gap-8 text-slate-500 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-emerald-500" />
              <span>{t('SEC / FINRA Regulated', 'SEC / FINRA 持牌监管')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-amber-500" />
              <span>{t('Real-time Data', '实时深度行情')}</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Visual Mockup */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Main Card */}
          <div className="glass-panel rounded-2xl p-6 border border-slate-700 shadow-2xl relative z-10">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">TSLA Call Option</h3>
                <p className="text-sm text-slate-400">Exp. Sep 24 • Strike $250</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-mono font-bold text-emerald-400">+124.5%</div>
                <div className="text-xs text-emerald-400/70">Unrealized P&L</div>
              </div>
            </div>

            {/* Simulated Chart */}
            <div className="h-48 flex items-end gap-2 mb-6">
               {[40, 65, 55, 80, 75, 90, 85, 120, 110, 140, 160].map((h, i) => (
                 <div 
                   key={i} 
                   className="flex-1 bg-gradient-to-t from-blue-900/20 to-blue-500 rounded-t-sm hover:to-blue-400 transition-colors"
                   style={{ height: `${h}%` }}
                 />
               ))}
            </div>

            {/* AI Insight Badge */}
            <div className="bg-slate-900/80 rounded-xl p-4 border border-indigo-500/30">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold">AI</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-indigo-300 mb-1">{t('Volatility Alert', '波动率预警')}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {t(
                      'Implied volatility is currently in the 90th percentile. Consider spreads to limit exposure.',
                      '当前隐含波动率处于 90% 分位。建议使用价差策略（Spreads）以降低风险敞口。'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Element - Greeks */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-12 -right-12 glass-panel p-4 rounded-xl border border-slate-700 w-48 z-0"
          >
            <div className="text-xs text-slate-500 uppercase font-bold mb-2">The Greeks</div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Delta</span>
                <span className="text-white font-mono">0.65</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Theta</span>
                <span className="text-red-400 font-mono">-0.04</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Gamma</span>
                <span className="text-white font-mono">0.02</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;