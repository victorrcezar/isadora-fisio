import React, { useRef, useState, useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import { MapPin, Check, Smartphone, MousePointer2 } from 'lucide-react';
import Reveal from './Reveal';

const BioMockup: React.FC = () => {
  // Estado para controlar quando iniciar as animações internas do celular
  const [startPhoneAnimation, setStartPhoneAnimation] = useState(false);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartPhoneAnimation(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (phoneRef.current) {
      observer.observe(phoneRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper 
      title="Posicionamento Visual e Local" 
      subtitle="Arrumando a casa para receber o paciente"
      className="bg-neutral-light overflow-hidden"
      enableAnimation={false} // Desativa animação do wrapper para controle manual
    >
      <div className="flex flex-col lg:flex-row gap-16 items-center justify-center mt-8 relative">
        
        {/* Floating Decorative Elements */}
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-float pointer-events-none"></div>

        {/* Bio Mockup Phone */}
        <div 
          ref={phoneRef}
          className={`relative z-10 group perspective-1000 ${startPhoneAnimation ? 'animate-bounce-in opacity-100' : 'opacity-0'}`}
        >
          {/* Phone Frame */}
          <div className="w-[320px] bg-white rounded-[3rem] shadow-2xl overflow-hidden border-8 border-gray-900 relative transform transition-transform duration-500 group-hover:rotate-y-6 group-hover:rotate-x-6 group-hover:scale-105" aria-label="Mockup de perfil do Instagram em um smartphone">
            
            {/* Dynamic Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-gray-900 rounded-b-xl z-20"></div>

            {/* Header */}
            <div className="bg-white pt-10 pb-2 px-4 flex justify-between items-center border-b border-gray-50">
              <span className="text-xs font-bold text-gray-800">isapirschnerl</span>
              <div className="flex gap-1" aria-hidden="true">
                <div className="w-1 h-1 rounded-full bg-gray-800"></div>
                <div className="w-1 h-1 rounded-full bg-gray-800"></div>
              </div>
            </div>

            <div className="p-5 pb-8">
              {/* Profile Header (Photo & Stats) */}
              <div 
                className={`flex gap-4 mb-5 items-center opacity-0 ${startPhoneAnimation ? 'animate-fade-in-up' : ''}`} 
                style={{ animationDelay: '500ms' }}
              >
                <div 
                  className="w-20 h-20 bg-gray-100 rounded-full p-1 border border-gold/30 shrink-0"
                  role="img"
                  aria-label="Foto de perfil da Dra. Isadora Pirschner"
                >
                  <img 
                    src="https://static.wixstatic.com/media/1f17f3_5bec3e1a6b584b9f93eef61e45b0cf9b~mv2.jpeg" 
                    alt="Foto de perfil da Dra. Isadora Pirschner" 
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div className="flex-1 flex justify-between items-center text-center px-1">
                  <div className="flex flex-col"><span className="font-bold text-gray-900 text-lg">159</span><span className="text-[10px] text-gray-600">posts</span></div>
                  <div className="flex flex-col"><span className="font-bold text-gray-900 text-lg">1.960</span><span className="text-[10px] text-gray-600">seguidores</span></div>
                  <div className="flex flex-col"><span className="font-bold text-gray-900 text-lg">470</span><span className="text-[10px] text-gray-600">seguindo</span></div>
                </div>
              </div>
              
              {/* Bio Text */}
              <div 
                className={`mb-4 opacity-0 ${startPhoneAnimation ? 'animate-fade-in-up' : ''}`} 
                style={{ animationDelay: '700ms' }}
              >
                <h3 className="font-bold text-gray-900 text-xs mb-1">Isadora Pirschner Lopes | Fisioterapeuta</h3>
                
                <div className="text-xs text-gray-800 space-y-0.5 leading-snug">
                  <p>✨ Te ensino a escutar o que seu corpo quer dizer!</p>
                  <p>♾️ Biomagnetismo Medicinal | Ozonioterapia | Acupuntura</p>
                  <p>📍 Vitória • Vila Velha • São Gabriel da Palha - ES</p>
                  <p>🗓️ Agende seu atendimento ↓</p>
                </div>
                <a 
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="mt-2 text-blue-900 font-semibold text-xs flex items-center gap-1 hover:underline transition-colors truncate"
                  aria-label="Link para agendamento via WhatsApp"
                >
                   <span className="rotate-45" aria-hidden="true">🔗</span> wa.me/5527997024348
                </a>

                 {/* Social Proof (Followed By) */}
                 <div className="flex items-center mt-3">
                   <div className="flex -space-x-1.5 mr-2">
                     <div className="w-4 h-4 rounded-full border border-white bg-gray-300"></div>
                     <div className="w-4 h-4 rounded-full border border-white bg-gray-400"></div>
                     <div className="w-4 h-4 rounded-full border border-white bg-gray-500"></div>
                   </div>
                   <p className="text-[9px] text-gray-500 leading-tight">
                     Seguido(a) por <span className="font-bold text-gray-800">jullyaandrade</span>, <span className="font-bold text-gray-800">keilla.duarte</span> e outras 15 pessoas
                   </p>
                 </div>
              </div>

              {/* Action Buttons */}
              <div 
                className={`flex gap-2 opacity-0 ${startPhoneAnimation ? 'animate-fade-in-up' : ''}`}
                style={{ animationDelay: '900ms' }}
              >
                <button 
                  className="flex-1 bg-primary text-white py-1.5 rounded-lg text-xs font-semibold shadow-lg shadow-primary/20 animate-pulse hover:animate-none transition-colors"
                  aria-label="Seguir perfil"
                >
                   Seguir
                </button>
                <button 
                  className="flex-1 bg-gray-100 text-gray-900 py-1.5 rounded-lg text-xs font-semibold hover:bg-gray-200 transition-colors"
                  aria-label="Enviar mensagem"
                >
                   Mensagem
                </button>
              </div>

              {/* Story Highlights Mock */}
              <div 
                className={`flex gap-4 mt-5 overflow-x-hidden opacity-0 ${startPhoneAnimation ? 'animate-fade-in-up' : ''}`}
                style={{ animationDelay: '1100ms' }}
                aria-label="Destaques dos Stories"
              >
                 {[1,2,3,4].map(i => (
                    <div key={i} className="flex flex-col items-center gap-1">
                       <div className="w-14 h-14 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center" aria-hidden="true">
                          <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                       </div>
                       <div className="w-8 h-2 bg-gray-100 rounded"></div>
                    </div>
                 ))}
              </div>
            </div>

            {/* Bottom Nav */}
            <div className="border-t border-gray-100 p-4 flex justify-between text-gray-400" role="navigation" aria-label="Navegação do Instagram">
               <button aria-label="Página inicial" className="text-gray-900"><Smartphone size={20} /></button>
               <button aria-label="Pesquisar" className="w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"></button>
               <button aria-label="Reels" className="w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"></button>
               <button aria-label="Loja" className="w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"></button>
               <button aria-label="Meu Perfil" className="w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"></button>
            </div>
          </div>
          
          {/* Floating Location Pins */}
          <div className="absolute -right-10 top-20 bg-white p-3 rounded-xl shadow-xl flex items-center gap-2 animate-float-delayed z-20 border border-gray-50">
             <div className="bg-red-50 p-1.5 rounded-full text-red-500" aria-hidden="true"><MapPin size={16} /></div>
             <span className="text-xs font-bold text-gray-800">Vitória</span>
          </div>
          <div className="absolute -left-8 bottom-40 bg-white p-3 rounded-xl shadow-xl flex items-center gap-2 animate-float z-20 border border-gray-50">
             <div className="bg-blue-50 p-1.5 rounded-full text-blue-500" aria-hidden="true"><MapPin size={16} /></div>
             <span className="text-xs font-bold text-gray-800">Vila Velha</span>
          </div>
        </div>

        {/* Text Strategy */}
        <Reveal delay={200} className="flex-1 space-y-8 max-w-lg">
          <div>
            <h3 className="text-3xl font-bold text-primary mb-6">
              A Fundação <span className="text-gold underline decoration-2 decoration-gold/30 underline-offset-4">Digital</span>
            </h3>
            <p className="text-neutral mb-8 leading-relaxed">
              Antes de investir em tráfego, organizamos o perfil para que cada visitante entenda imediatamente o seu valor.
            </p>
            
            <div className="space-y-4">
              {[
                { label: 'Bio & Localização', desc: 'Clareza total: Quem é, O que trata e Onde atende (Grande Vitória).' },
                { label: 'Conteúdos Fixados', desc: 'Os 3 pilares visíveis: "O que faço", "Meu Método" e "Terapias".' },
                { label: 'Destaques Estratégicos', desc: 'Depoimentos, Perguntas Frequentes e Bastidores organizados.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                   <div className="bg-primary/5 p-2 h-fit rounded-lg text-primary" aria-hidden="true"><Check size={20} /></div>
                   <div>
                      <h4 className="font-bold text-primary text-sm">{item.label}</h4>
                      <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </SectionWrapper>
  );
};

export default BioMockup;