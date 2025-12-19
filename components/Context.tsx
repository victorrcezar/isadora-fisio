import React from 'react';
import SectionWrapper from './SectionWrapper';
import { AlertCircle, CheckCircle2, Navigation, Target, TrendingUp, MapPin } from 'lucide-react';
import Reveal from './Reveal';

const Context: React.FC = () => {
  return (
    <>
      {/* Context Section */}
      <SectionWrapper 
        title="O Contexto do Paciente" 
        subtitle="Por que as redes sociais são parte essencial do processo clínico moderno?"
        className="bg-neutral-light relative z-10"
        enableAnimation={false} // Desativa animação em bloco para usar stagger
      >
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: AlertCircle,
              color: "text-primary",
              border: "border-primary",
              title: "A Dor e a Desinformação",
              desc: "Pacientes convivem com dores crônicas muitas vezes por falta de orientação. O Instagram serve como a primeira janela de educação e acolhimento."
            },
            {
              icon: Navigation,
              color: "text-gold",
              border: "border-gold",
              title: "A Decisão de Agendar",
              desc: "O agendamento não acontece por impulso. É um processo de decisão racional e emocional baseado em segurança técnica e empatia."
            },
            {
              icon: CheckCircle2,
              color: "text-accent",
              border: "border-accent",
              title: "Confiança como Pilar",
              desc: "Redes sociais não são apenas vitrine, são ambientes de relacionamento. A confiança é construída antes mesmo do paciente entrar no consultório."
            }
          ].map((item, idx) => (
            <Reveal key={idx} delay={idx * 150} className="h-full">
              <div className="group relative h-full">
                 <div className={`absolute inset-0 bg-gradient-to-br from-white to-gray-100 rounded-2xl transform transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-1 shadow-lg`}></div>
                 <div className={`relative p-8 h-full bg-white rounded-2xl border-t-4 ${item.border} shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center`}>
                    <div className={`p-4 rounded-full bg-gray-50 mb-6 group-hover:scale-110 transition-transform duration-300 ${item.color}`}>
                      <item.icon size={32} />
                    </div>
                    <h3 className={`text-xl font-bold mb-4 ${item.color}`}>{item.title}</h3>
                    <p className="text-neutral text-sm leading-relaxed text-gray-600">
                      {item.desc}
                    </p>
                 </div>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionWrapper>

      {/* Objectives Section */}
      <SectionWrapper dark title="Objetivos Estratégicos (Visão 2026)" className="relative overflow-hidden" enableAnimation={false}>
        {/* Background Texture */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            {[
              "Aumentar faturamento e ticket médio em Vitória e Grande Vitória",
              "Reduzir dependência de deslocamentos físicos excessivos",
              "Implementar Ecossistema: 50% Tráfego (Aquisição) + 50% Orgânico (Retenção)",
              "Construir marca pessoal sólida para futuras mentorias e cursos"
            ].map((obj, idx) => (
              <Reveal key={idx} delay={idx * 100} className="w-full">
                <div className="flex items-center gap-4 group p-3 rounded-lg hover:bg-white/5 transition-colors cursor-default">
                  <div className="bg-primary-light p-3 rounded-lg border border-gold/20 group-hover:border-gold/60 transition-colors shadow-lg shadow-black/20">
                    <Target className="text-gold group-hover:scale-110 transition-transform" size={20} />
                  </div>
                  <p className="text-gray-200 font-light text-lg group-hover:text-white transition-colors">{obj}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={400}>
            <div className="relative">
               <div className="absolute -inset-1 bg-gradient-to-r from-gold to-accent rounded-2xl blur opacity-30 animate-pulse"></div>
               <div className="bg-gradient-to-b from-primary-light to-primary p-8 rounded-2xl border border-gray-700 relative shadow-2xl">
                  <div className="absolute -top-4 -right-4 bg-gold text-primary font-bold px-6 py-2 text-sm rounded-full shadow-lg flex items-center gap-2 animate-bounce">
                    <TrendingUp size={16} /> FOCO REGIONAL
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <span className="text-6xl text-gold/20 font-serif absolute top-4 left-4">“</span>
                    <p className="text-gray-300 italic text-lg leading-relaxed text-center px-4 pt-4">
                      O digital será seu <strong className="text-white border-b-2 border-gold/50">ativo de longo prazo</strong>.
                      <br/><br/>
                      Não buscamos apenas lotar agenda, mas <span className="text-gold font-bold">previsibilidade financeira</span> e autoridade para que os pacientes venham até você, reduzindo seu esforço ativo de captação.
                    </p>
                    <span className="text-6xl text-gold/20 font-serif absolute bottom-0 right-4 rotate-180">“</span>
                  </div>
               </div>
            </div>
          </Reveal>
        </div>
      </SectionWrapper>
    </>
  );
};

export default Context;