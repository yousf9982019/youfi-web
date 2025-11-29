import React from 'react';
import { motion } from 'framer-motion';
import { Brain, DollarSign, Eye, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Features: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Brain className="w-8 h-8 text-indigo-400" />,
      title: t("Smarter Decisions", "更聪明的决策"),
      desc: t(
        "AI-driven strategy recommendations and real-time P&L simulations make complex options simple.",
        "AI智能策略推荐 + 数据洞察 + 真实盈亏模拟，让复杂的期权交易变得简单。"
      ),
      label: t("Smart", "智能")
    },
    {
      icon: <DollarSign className="w-8 h-8 text-emerald-400" />,
      title: t("Lower Costs", "更低交易成本"),
      desc: t(
        "Stop letting high fees eat your profits. Zero commission and direct market maker execution.",
        "零佣金 + 直连做市商。告别高昂费率吞噬收益，保留每一分利润。"
      ),
      label: t("Value", "价值")
    },
    {
      icon: <Eye className="w-8 h-8 text-blue-400" />,
      title: t("Crystal Clear", "更清晰透明"),
      desc: t(
        "No black boxes. Visualized Greeks, transparent pricing, and instant execution data.",
        "拒绝黑箱、滑点。提供高频低延迟撮合与机构级定价深度数据。"
      ),
      label: t("Transparent", "透明")
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-pink-400" />,
      title: t("Fair Opportunities", "更公平机会"),
      desc: t(
        "Institutional-grade tools, now for the individual. Leveling the playing field against Wall Street.",
        "打破华尔街与散户的不平等。金融权利民主化，属于每一个“你”。"
      ),
      label: t("Fair", "公平")
    }
  ];

  return (
    <section id="features" className="py-24 bg-youfi-dark relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            {t('Empower Your ', '赋能你的')} <span className="text-gradient-brand">{t('Financial Freedom', '财富自由')}</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            {t(
              'Traditional brokerages were built for the past. YouFi is built for the complexity of modern markets, simplified for you.',
              '传统券商属于过去。YouFi 专为现代市场的复杂性而生，但为你而简化。'
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl hover:border-blue-500/50 transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                {feature.icon}
              </div>
              <div className="bg-slate-900/50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 border border-slate-700 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {feature.desc}
              </p>
              <span className="text-xs font-bold tracking-wider text-slate-500 uppercase group-hover:text-blue-400 transition-colors">
                {feature.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;