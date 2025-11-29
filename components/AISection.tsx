import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BarChart2, Lock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AISection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="ai" className="py-24 bg-gradient-to-b from-youfi-dark to-slate-900">
      <div className="max-w-5xl mx-auto px-6 text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
          {t('Intelligence that ', '为您服务的')} <span className="text-indigo-400">{t('Works for You', '智能大脑')}</span>
        </h2>
        <p className="text-slate-400 text-lg">
          {t(
            "We don't just execute trades. We help you plan them. Our proprietary AI analyzes market sentiment, volatility, and historical data to suggest optimal strategies.",
            "不止于交易，更在于规划。我们的专有AI分析市场情绪、波动率和历史数据，为您推荐最优策略。"
          )}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-panel border border-indigo-500/20 rounded-3xl overflow-hidden relative">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
           
           <div className="grid md:grid-cols-2">
              <div className="p-12 flex flex-col justify-center space-y-8">
                 <div className="space-y-6">
                    <div className="flex items-start gap-4">
                       <div className="p-3 bg-indigo-900/50 rounded-lg text-indigo-400">
                          <Sparkles size={24} />
                       </div>
                       <div>
                          <h3 className="text-xl font-bold text-white mb-2">{t('Smart Strategy Discovery', '智能策略发现')}</h3>
                          <p className="text-slate-400">
                            {t(
                              'Unsure whether to buy a Call or sell a Put? Tell our AI your outlook (e.g., "Bullish on Tech"), and we generate risk-adjusted strategies.',
                              '买入看涨还是卖出看跌？告诉 AI 您的观点（例如“看好科技股”），我们为您生成风险调整后的最佳策略。'
                            )}
                          </p>
                       </div>
                    </div>
                    <div className="flex items-start gap-4">
                       <div className="p-3 bg-emerald-900/50 rounded-lg text-emerald-400">
                          <BarChart2 size={24} />
                       </div>
                       <div>
                          <h3 className="text-xl font-bold text-white mb-2">{t('Visual Risk Profile', '可视化风险概览')}</h3>
                          <p className="text-slate-400">
                            {t(
                              'Interactive P&L charts show exactly what you make or lose at any price point. No more guesswork.',
                              '交互式盈亏图表精确展示不同价格点的收益与亏损。告别盲目猜测。'
                            )}
                          </p>
                       </div>
                    </div>
                 </div>
                 
                 <button className="self-start text-white border-b border-indigo-400 pb-1 hover:text-indigo-300 transition-colors">
                    {t('Explore AI Features', '探索 AI 功能')} &rarr;
                 </button>
              </div>

              {/* Mock Interface */}
              <div className="bg-black/40 p-8 border-l border-slate-800">
                 <div className="bg-slate-900 rounded-xl border border-slate-700 p-6 space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                       <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                          <Sparkles size={14} className="text-white" />
                       </div>
                       <span className="text-sm font-semibold text-slate-300">{t('YouFi Assistant', 'YouFi 助手')}</span>
                    </div>
                    
                    <div className="space-y-3">
                       <div className="bg-slate-800 rounded-lg rounded-tl-none p-3 text-sm text-slate-300 max-w-[90%]">
                          {t(
                            "Based on AAPL's upcoming earnings and high IV rank, a Bull Put Spread offers a higher probability of profit than a naked Call.",
                            "基于 AAPL 即将发布的财报和高 IV Rank，卖出看跌价差（Bull Put Spread）比单纯买入看涨期权胜率更高。"
                          )}
                       </div>
                       <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                             <span className="text-indigo-300 font-bold text-sm">{t('Recommended Strategy', '推荐策略')}</span>
                             <span className="text-emerald-400 text-xs bg-emerald-900/30 px-2 py-1 rounded">Pop: 68%</span>
                          </div>
                          <div className="flex justify-between text-sm text-white font-mono">
                             <span>Sell 170 Put</span>
                             <span>Buy 165 Put</span>
                          </div>
                          <div className="mt-3 w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                             <div className="bg-emerald-500 h-full w-[68%]" />
                          </div>
                          <div className="flex justify-between mt-1 text-[10px] text-slate-500">
                             <span>Max Loss: $420</span>
                             <span>Max Profit: $80</span>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default AISection;