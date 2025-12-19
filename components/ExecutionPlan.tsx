import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { Calendar, Instagram, Video, ArrowRight, CheckCircle, Lightbulb } from 'lucide-react';
import { TimelinePhase } from '../types';
import Reveal from './Reveal';

const phases: TimelinePhase[] = [
  {
    period: "Dias 1 - 30",
    title: "Fundação e Arrumação",
    focus: "Bio, Posts Fixados e Destaques.",
    description: "Antes de acelerar, precisamos arrumar a casa. Definir claramente: Quem sou, O que trato (Dores) e Onde atendo (Vitória/VV).",
    cta: "Agende sua avaliação",
    tooltipText: "Tráfego pago em perfil desorganizado é dinheiro jogado fora. A base precisa estar sólida para receber visitantes."
  },
  {
    period: "Dias 31 - 60",
    title: "Educação e Diferenciação",
    focus: "Aprofundamento nas técnicas e filtragem.",
    description: "Explicar o 'como'. Tirar dúvidas sobre Ozonioterapia/Biomagnetismo e mostrar por que seu método integrativo é superior ao convencional.",
    cta: "Entenda a causa da sua dor",
    tooltipText: "Agora que confiam, ensinamos. É aqui que separamos curiosos de pacientes ideais dispostos a investir."
  },
  {
    period: "Dias 61 - 90",
    title: "Conversão e Rotina",
    focus: "Prova social e oferta direta.",
    description: "Com a audiência educada, intensificamos os convites para agendamento, mostramos feedbacks (éticos) e rotina de agenda cheia.",
    cta: "Últimos horários da semana",
    tooltipText: "Com autoridade estabelecida, a oferta de horário soa como uma oportunidade exclusiva, não como um anúncio chato."
  }
];

const ExecutionPlan: React.FC = () => {
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);

  return (
    <>
      {/* Frequency Section */}
      <div className="bg-white py-20 border-b border-gray-200 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-gold"></div>
        <div className="max-w-4xl mx-auto px-6">
          <Reveal>
            <h3 className="text-3xl font-bold text-primary text-center mb-4">Ritmo Sustentável</h3>
            <p className="text-center text-gray-500 max-w-2xl mx-auto mb-12">
              Não precisamos de excesso, precisamos de precisão. O objetivo é consistência ao longo dos meses, não picos de exaustão.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 text-center">
              
              <div className="p-8 bg-neutral-light rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
                <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                   <Instagram className="text-primary" size={32} />
                </div>
                <h4 className="font-bold text-4xl text-primary mb-1">2-4</h4>
                <p className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-2">Posts / Semana</p>
                <p className="text-xs text-neutral">Feed e Reels (Estratégicos)</p>
              </div>

              <div className="p-8 bg-gradient-to-b from-primary to-primary-light rounded-2xl shadow-xl transform scale-105 border border-gold/30 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="w-16 h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center shadow-sm mb-4 backdrop-blur-sm border border-white/10 group-hover:rotate-12 transition-transform">
                   <Calendar className="text-gold" size={32} />
                </div>
                <h4 className="font-bold text-4xl text-white mb-1">Diário</h4>
                <p className="text-sm font-bold uppercase tracking-wide text-gold mb-2">Stories</p>
                <p className="text-xs text-gray-300">Relacionamento e Bastidores</p>
              </div>

              <div className="p-8 bg-neutral-light rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
                <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                   <CheckCircle className="text-primary" size={32} />
                </div>
                <h4 className="font-bold text-2xl text-primary mb-1 mt-2">Constância</h4>
                <p className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-2">É maior que volume</p>
                <p className="text-xs text-neutral">Qualidade &gt; Quantidade</p>
              </div>

            </div>
          </Reveal>
        </div>
      </div>

      {/* Timeline Section */}
      <SectionWrapper dark title="Cronograma de Evolução" subtitle="A construção da autoridade acontece em camadas lógicas" enableAnimation={false}>
        <div className="relative mt-16 space-y-20 md:space-y-16">
          {/* Continuous Line */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gold to-transparent -translate-x-1/2"></div>
          
          {phases.map((phase, index) => (
            <div 
              key={index} 
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group transition-all duration-500 ${hoveredPhase === index ? 'scale-105' : ''}`}
              onMouseEnter={() => setHoveredPhase(index)}
              onMouseLeave={() => setHoveredPhase(null)}
            >
              
              {/* Central Node & Tooltip Container */}
              <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                {/* Node Circle */}
                <Reveal delay={index * 200 + 100}>
                    <div className={`flex items-center justify-center w-12 h-12 rounded-full border-4 transition-all duration-300 shadow-[0_0_15px_rgba(196,155,102,0.5)] cursor-help ${hoveredPhase === index ? 'bg-gold border-white scale-110' : 'bg-primary border-gold text-white'}`}>
                    <span className="font-bold text-sm">{index + 1}</span>
                    </div>
                </Reveal>

                {/* Floating Tooltip (Visible on Hover) */}
                <div 
                  className={`absolute top-14 w-64 bg-primary text-white p-4 rounded-xl border border-gold/40 shadow-2xl transition-all duration-500 z-50 ${hoveredPhase === index ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary border-t border-l border-gold/40 rotate-45"></div>
                  <div className="flex items-center gap-2 mb-2 text-gold font-bold text-xs uppercase tracking-wider">
                     <Lightbulb size={14} /> Por que essa fase?
                  </div>
                  <p className="text-sm leading-relaxed text-gray-200">{phase.tooltipText}</p>
                </div>
              </div>
              
              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] ml-auto md:ml-0 px-4">
                 <Reveal delay={index * 200}>
                   <div className={`bg-primary-light/80 p-6 rounded-2xl border transition-all duration-300 backdrop-blur-sm relative overflow-hidden ${hoveredPhase === index ? 'border-gold shadow-2xl shadow-gold/10 -translate-y-2' : 'border-gray-700 shadow-lg'}`}>
                      
                      {/* Hover Gradient BG */}
                      <div className={`absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent transition-opacity duration-500 ${hoveredPhase === index ? 'opacity-100' : 'opacity-0'}`}></div>

                      <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-3">
                           <span className="bg-gold/20 text-gold px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-gold/20">{phase.period}</span>
                        </div>
                        
                        <h3 className="font-bold text-2xl text-white mb-2">{phase.title}</h3>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed border-b border-gray-700 pb-4">{phase.description}</p>
                        
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                             <CheckCircle size={16} className="text-accent mt-1 flex-shrink-0" />
                             <div>
                               <span className="text-xs text-gray-400 uppercase font-bold">Foco Estratégico</span>
                               <p className="text-gray-200 text-sm">{phase.focus}</p>
                             </div>
                          </div>
                          
                          <div className={`p-3 rounded-lg border flex items-center gap-3 transition-colors ${hoveredPhase === index ? 'bg-gold text-primary border-gold' : 'bg-primary-dark text-gray-400 border-gray-700'}`}>
                             <ArrowRight size={16} />
                             <span className="text-sm font-medium">CTA: "{phase.cta}"</span>
                          </div>
                        </div>
                      </div>

                   </div>
                 </Reveal>
              </div>
            </div>
          ))}

        </div>
      </SectionWrapper>
    </>
  );
};

export default ExecutionPlan;