import React, { useEffect, useState, useRef } from 'react';
import SectionWrapper from './SectionWrapper';
import { Activity, Brain, Users, Sparkles, Plus, Info } from 'lucide-react';
import { Pillar } from '../types';
import Reveal from './Reveal';

const pillars: Pillar[] = [
  {
    title: "Dor e Solução",
    percentage: 40,
    goal: "Atração",
    description: "Conteúdos que geram identificação imediata. O paciente precisa ler e pensar: 'Isso é exatamente o que eu sinto'.",
    examples: ["Por que sua dor lombar volta sempre?", "Mitos sobre hérnia de disco", "3 sinais que sua dor é muscular"],
    icon: Activity,
    tooltipText: "Sem identificação, não há atenção. O paciente precisa se ver no problema para aceitar a solução."
  },
  {
    title: "Autoridade Simples",
    percentage: 25,
    goal: "Confiança",
    description: "Demonstração do seu domínio técnico de forma acessível. Como você avalia? Como você pensa o caso?",
    examples: ["Como funciona minha avaliação", "Por que não trato apenas o sintoma", "Estudo de caso (anonimizado)"],
    icon: Brain,
    tooltipText: "Técnica gera segurança. Traduzimos termos complexos para mostrar que você domina o assunto sem ser arrogante."
  },
  {
    title: "Terapias Integrativas",
    percentage: 20,
    goal: "Diferenciação",
    description: "Educação sobre as ferramentas (Ozonioterapia, Acupuntura) sem misticismo, focando na fisiologia e função.",
    examples: ["Como a Ozonioterapia reduz inflamação", "A lógica do Biomagnetismo", "Acupuntura além da dor"],
    icon: Sparkles,
    tooltipText: "O desconhecido gera medo. Explicar a lógica biológica elimina barreiras para terapias de alto valor."
  },
  {
    title: "Humano e Local",
    percentage: 15,
    goal: "Proximidade",
    description: "Conexão pessoal e geográfica. Bastidores, valores pessoais e reforço da atuação no Espírito Santo.",
    examples: ["Minha rotina de estudos", "Atendendo em Vitória/VV", "Por que escolhi a Fisioterapia Integrativa"],
    icon: Users,
    tooltipText: "Pessoas compram de pessoas. Sua localização e seu rosto criam o laço emocional necessário para a visita."
  }
];

// Component to animate numbers
const AnimatedNumber = ({ end }: { end: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const duration = 2000;
        const stepTime = Math.abs(Math.floor(duration / end));
        const timer = setInterval(() => {
          start += 1;
          setCount(start);
          if (start === end) clearInterval(timer);
        }, stepTime);
        observer.disconnect();
      }
    });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{count}</span>;
}

const StrategyPillars: React.FC = () => {
  const [activePillar, setActivePillar] = useState<number | null>(null);

  return (
    <SectionWrapper 
      title="Metodologia de Conteúdo" 
      subtitle="4 Pilares imutáveis que guiam toda a produção editorial"
      className="bg-gray-50"
      enableAnimation={false}
    >
      <div className="grid md:grid-cols-2 gap-8 mt-12">
        {pillars.map((pilar, index) => (
          <Reveal key={index} delay={index * 150} className="h-full">
            <div 
              className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full"
              onMouseEnter={() => setActivePillar(index)}
              onMouseLeave={() => setActivePillar(null)}
            >
              {/* Background Progress Bar Effect */}
              <div 
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-gold transition-all duration-1000 ease-out z-10"
                style={{ width: activePillar === index ? '100%' : '0%' }}
              ></div>

              {/* Tooltip Overlay */}
              <div 
                className={`absolute top-4 right-4 z-20 transition-all duration-500 transform ${activePillar === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}
              >
                <div className="bg-primary text-white text-xs p-3 rounded-lg shadow-xl border border-gold/30 max-w-[200px] relative">
                   <div className="flex items-center gap-2 mb-1 text-gold font-bold uppercase tracking-wider text-[10px]">
                     <Info size={12} /> Insight Estratégico
                   </div>
                   <p className="leading-relaxed">{pilar.tooltipText}</p>
                   {/* Arrow */}
                   <div className="absolute -bottom-1 right-4 w-2 h-2 bg-primary border-b border-r border-gold/30 rotate-45"></div>
                </div>
              </div>

              <div className="p-8 relative overflow-hidden rounded-2xl">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-xl transition-colors duration-300 relative z-10 ${activePillar === index ? 'bg-primary text-gold' : 'bg-primary-light text-white'}`}>
                    <pilar.icon size={28} />
                  </div>
                  <div className="text-right">
                    <span className="text-5xl font-bold text-gray-100 group-hover:text-primary/10 transition-colors">
                      <AnimatedNumber end={pilar.percentage} />%
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 mb-2 relative z-10">
                  <h3 className="text-2xl font-bold text-primary">{pilar.title}</h3>
                  <span className="bg-gold/10 text-gold-dark text-xs font-bold px-2 py-1 rounded uppercase tracking-wider border border-gold/20">
                    {pilar.goal}
                  </span>
                </div>
                
                <p className="text-neutral text-sm mb-8 leading-relaxed h-16 relative z-10">
                  {pilar.description}
                </p>

                {/* Expandable Section */}
                <div className={`bg-neutral-light/50 rounded-xl p-5 border border-dashed border-gray-300 transition-all duration-300 relative z-10 ${activePillar === index ? 'bg-primary-light/5 border-primary/20' : ''}`}>
                  <p className="text-xs font-bold text-primary mb-3 uppercase flex items-center gap-2">
                    <Plus size={12} /> Exemplos de Pauta
                  </p>
                  <ul className="space-y-2">
                    {pilar.examples.map((ex, i) => (
                      <li key={i} className="text-sm text-neutral-600 flex items-start gap-2">
                        <div className={`w-1.5 h-1.5 mt-1.5 rounded-full flex-shrink-0 transition-colors ${activePillar === index ? 'bg-gold' : 'bg-gray-400'}`}></div>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default StrategyPillars;