import React from 'react';
import { ShieldCheck, TrendingUp, Users, ChevronDown, Activity } from 'lucide-react';
import Reveal from './Reveal';

const Hero: React.FC = () => {
  return (
    <header className="relative bg-primary overflow-hidden min-h-screen flex items-center justify-center text-center px-6">
      {/* Dynamic Animated Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Large Gold Blob */}
        <div className="absolute -top-[10%] -left-[10%] w-[40rem] h-[40rem] bg-gold/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        
        {/* Accent Blob */}
        <div className="absolute top-[40%] -right-[10%] w-[35rem] h-[35rem] bg-accent/20 rounded-full blur-[120px] animate-float"></div>
        
        {/* Center Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50rem] h-[20rem] bg-primary-light rounded-full blur-[80px] opacity-60"></div>

        {/* Floating Icons/Elements */}
        <div className="absolute top-1/4 left-[15%] text-gold/20 animate-float-delayed">
           <Activity size={48} />
        </div>
        <div className="absolute bottom-1/3 right-[15%] text-accent/30 animate-float">
           <Users size={64} />
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center h-full pt-10">
        <Reveal delay={200}>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-gold/30 text-gold text-sm font-semibold mb-10 uppercase tracking-widest backdrop-blur-md hover:bg-white/10 transition-all duration-300 shadow-lg shadow-gold/5 cursor-default group">
            <ShieldCheck size={18} className="group-hover:scale-110 transition-transform" />
            <span>Plano Estratégico &middot; Fisioterapia Integrativa</span>
          </div>
        </Reveal>
        
        <Reveal delay={400}>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8 tracking-tight">
            Posicionamento Clínico <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold animate-pulse-slow">
              e Autoridade Digital
            </span>
          </h1>
        </Reveal>
        
        <Reveal delay={600}>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Uma estratégia de 90 dias focada em <strong className="text-white font-medium border-b border-gold/50 pb-0.5">educação</strong>, <strong className="text-white font-medium border-b border-gold/50 pb-0.5">confiança</strong> e <strong className="text-white font-medium border-b border-gold/50 pb-0.5">agenda qualificada</strong>. 
            <span className="block mt-4 text-gray-400 text-lg">Sem dancinhas. Sem promessas falsas. Apenas ciência e conexão.</span>
          </p>
        </Reveal>

        <Reveal delay={800} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
             <div className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                <TrendingUp size={20} className="text-accent" />
                <span className="text-gray-200">Crescimento Sustentável</span>
             </div>
             <div className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                <Users size={20} className="text-accent" />
                <span className="text-gray-200">Conexão Local Real</span>
             </div>
          </div>
        </Reveal>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gold/50">
          <ChevronDown size={32} />
        </div>
      </div>
    </header>
  );
};

export default Hero;