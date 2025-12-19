import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Ban, BarChart3, CheckSquare, Rocket, MessageCircle, MousePointerClick, TrendingUp, Target } from 'lucide-react';
import Reveal from './Reveal';

const MetricsAndCommitment: React.FC = () => {
  return (
    <>
      {/* Ecosystem Logic & Metrics */}
      <SectionWrapper title="A Lógica de Crescimento" subtitle="Como o Tráfego Pago e o Conteúdo Orgânico trabalham juntos" enableAnimation={false}>
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          
          {/* Ecosystem Explanation */}
          <Reveal>
            <div className="h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <Target className="text-gold" /> O Ecossistema (50/50)
              </h3>
              <p className="text-neutral mb-8 leading-relaxed">
                Investir em tráfego sem conteúdo é desperdício. Conteúdo sem tráfego é lento. 
                Nossa estratégia integra os dois mundos:
              </p>
              
              <div className="space-y-4">
                 <div className="flex gap-4 p-4 rounded-xl bg-white border-l-4 border-gold shadow-sm">
                    <div>
                       <h4 className="font-bold text-primary text-sm uppercase mb-1">Tráfego Pago (50%)</h4>
                       <p className="text-sm text-gray-600">Focado em <strong>AQUISIÇÃO</strong>. Traz pessoas novas da região com a dor específica direto para o perfil.</p>
                    </div>
                 </div>
                 <div className="flex gap-4 p-4 rounded-xl bg-white border-l-4 border-accent shadow-sm">
                    <div>
                       <h4 className="font-bold text-primary text-sm uppercase mb-1">Orgânico (50%)</h4>
                       <p className="text-sm text-gray-600">Focado em <strong>RETENÇÃO e CONFIANÇA</strong>. É o que faz a pessoa que clicou no anúncio decidir agendar.</p>
                    </div>
                 </div>
              </div>
            </div>
          </Reveal>
          
          {/* Future Vision */}
          <Reveal delay={400}>
            <div className="relative group h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light rounded-2xl blur opacity-90 transition-opacity duration-500"></div>
              <div className="bg-primary text-white p-8 rounded-2xl relative border border-gray-700 h-full flex flex-col justify-center overflow-hidden">
                 {/* Background Glow */}
                 <div className="absolute -right-10 -top-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl"></div>
                 
                 <div className="relative z-10">
                   <div className="bg-white/10 w-fit p-3 rounded-xl mb-6 backdrop-blur-sm border border-white/10">
                     <TrendingUp className="text-gold" size={32} />
                   </div>
                   <h3 className="text-2xl font-bold mb-4">Visão de Futuro (Médio Prazo)</h3>
                   <p className="text-gray-300 leading-relaxed mb-6">
                     Ao consolidar sua autoridade clínica agora, preparamos o terreno para expansão além do atendimento 1:1.
                     <br/><br/>
                     O próximo passo natural é o ensino: <strong>Mentorias e Cursos</strong> para outros profissionais, gerando receita escalável.
                   </p>
                   <div className="inline-block px-4 py-2 bg-gold text-primary font-bold text-xs rounded-lg uppercase tracking-wider shadow-lg shadow-gold/20">
                     Próxima Fase
                   </div>
                 </div>
              </div>
            </div>
          </Reveal>

        </div>
      </SectionWrapper>

      {/* Anti-Goals & Commitments */}
      <div className="bg-neutral-light py-20 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <Reveal>
            <div className="grid md:grid-cols-2 gap-12">
              
              {/* O que não faremos */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border-l-8 border-red-800 hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center gap-3">
                  <div className="bg-red-100 p-2 rounded-lg"><Ban size={24} /></div>
                  O que NÃO faremos
                </h3>
                <div className="space-y-4">
                  {[
                    "Trends de dancinhas desconexas",
                    "Promessas de 'cura milagrosa'",
                    "Dependência de viralização aleatória",
                    "Atrair público de baixo ticket (Curiosos)"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-600 bg-red-50/50 p-3 rounded-lg">
                       <span className="text-red-500 text-xs">❌</span> {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Compromissos */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border-l-8 border-accent hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-bold text-accent mb-6 flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg"><CheckSquare size={24} /></div>
                  Compromissos Mútuos
                </h3>
                <div className="space-y-4">
                  {[
                    "Responder Directs com agilidade (Dores têm pressa)",
                    "Aparecer nos Stories (Conexão humana)",
                    "Validar criativos de anúncios periodicamente",
                    "Focar no pós-venda para gerar indicações"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-700 bg-green-50/50 p-3 rounded-lg border border-green-100">
                       <span className="text-accent font-bold">✓</span> <strong className="font-medium text-sm">{item}</strong>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
};

export default MetricsAndCommitment;