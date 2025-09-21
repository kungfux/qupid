import React from 'react';

interface HeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle, ctaText }) => {
  return (
    <section
      style={{
        padding: '4rem 2rem',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      <div
        style={{
          padding: '2rem',
          borderRadius: '8px',
          display: 'inline-block',
        }}
      >
        <h1 style={{ fontSize: '2.5rem', margin: '0 0 1rem' }}>{title}</h1>
        {subtitle && (
          <p style={{ fontSize: '1.25rem', margin: '0 0 2rem' }}>{subtitle}</p>
        )}
        {ctaText && (
          <button
            style={{
              padding: '0.75rem 2rem',
              fontSize: '1rem',
              borderRadius: '4px',
              border: 'none',
              background: '#0070f3',
              color: '#fff',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
          >
            {ctaText}
          </button>
        )}
      </div>
    </section>
  );
};

export default Hero;
