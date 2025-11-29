import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Story from './components/Story';
import AISection from './components/AISection';
import Footer from './components/Footer';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

const CTAPanel: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto glass-panel p-12 rounded-3xl text-center border border-blue-500/20 bg-gradient-to-b from-blue-900/10 to-transparent">
          <h2 className="text-4xl font-display font-bold mb-6">
            {t('Ready to take control?', '准备好掌控未来了吗？')}
          </h2>
          <p className="text-slate-400 mb-8 text-lg">
            {t(
              'Join thousands of investors using YouFi to navigate the market with clarity and confidence.',
              '加入数万名投资者，使用 YouFi 以清晰、自信和自由掌控市场。'
            )}
          </p>
          <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl hover:scale-105 transform duration-200">
            {t('Open Free Account', '免费开户')}
          </button>
      </div>
    </section>
  );
}

function App() {
  return (
    <LanguageProvider>
      <div className="bg-youfi-dark min-h-screen text-white font-sans selection:bg-blue-500 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <AISection />
          <Story />
          <CTAPanel />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;