import React from 'react';
import Reveal from './Reveal';

interface SectionWrapperProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  dark?: boolean;
  id?: string;
  enableAnimation?: boolean; // Nova prop para controlar animação do conteúdo
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ 
  children, 
  title, 
  subtitle, 
  className = "", 
  dark = false,
  id,
  enableAnimation = true // Padrão true para manter comportamento original
}) => {
  return (
    <section 
      id={id}
      className={`py-16 px-6 md:px-12 lg:px-24 w-full ${dark ? 'bg-primary text-neutral-light' : 'bg-neutral-light text-primary'} ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {(title || subtitle) && (
          <Reveal>
            <div className="mb-12 text-center">
              {title && (
                <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${dark ? 'text-white' : 'text-primary'}`}>
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className={`text-lg max-w-2xl mx-auto ${dark ? 'text-gray-300' : 'text-neutral'}`}>
                  {subtitle}
                </p>
              )}
              <div className={`w-24 h-1 mx-auto mt-6 rounded-full ${dark ? 'bg-gold' : 'bg-primary'}`}></div>
            </div>
          </Reveal>
        )}
        
        {enableAnimation ? (
          <Reveal>
            {children}
          </Reveal>
        ) : (
          children
        )}
      </div>
    </section>
  );
};

export default SectionWrapper;