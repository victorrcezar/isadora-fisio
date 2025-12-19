import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Context from './components/Context';
import StrategyPillars from './components/StrategyPillars';
import ExecutionPlan from './components/ExecutionPlan';
import BioMockup from './components/BioMockup';
import MetricsAndCommitment from './components/MetricsAndCommitment';

const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full min-h-screen font-sans text-neutral-800 overflow-x-hidden">
      
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 z-50 bg-gray-200">
        <div 
          className="h-full bg-gradient-to-r from-primary via-accent to-gold"
          style={{ width: `${scrollProgress * 100}%` }}
        ></div>
      </div>

      <Hero />
      <Context />
      <StrategyPillars />
      <ExecutionPlan />
      <BioMockup />
      <MetricsAndCommitment />
      
      <footer className="bg-primary text-white py-20 text-center border-t border-gold/10 relative overflow-hidden">
        {/* Footer Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
           <div className="absolute -left-20 top-20 w-64 h-64 bg-gold rounded-full blur-[100px]"></div>
           <div className="absolute -right-20 bottom-20 w-64 h-64 bg-accent rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Pronta para começar?</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto text-lg font-light leading-relaxed">
            Uma estratégia sólida se constrói com consistência, clareza e execução. 
            Vamos transformar sua autoridade técnica em posicionamento digital.
          </p>
          
          <p className="mt-12 text-xs text-gray-600">
            © {new Date().getFullYear()} UP! Company. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;