import { useState, useEffect } from 'react';
import './TransitionLoader.css';

function TransitionLoader({ community }) {
  const [loadingText, setLoadingText] = useState('Conectando...');

  useEffect(() => {
    // Animación de texto de carga
    const timer1 = setTimeout(() => setLoadingText('Cargando música...'), 500);
    const timer2 = setTimeout(() => setLoadingText('Preparando...'), 1500);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div 
      className="transition-loader"
      style={{
        '--accent-color': community.color,
        '--accent-rgb': community.colorRgb
      }}
    >
      {/* Animación de carga */}
      <div className="loader-content">
        <div className="loader-glow"></div>
        
        <div className="logo-pulse-container">
          <img 
            src={community.logo} 
            alt={community.name}
            className="loader-logo"
            style={{ 
              width: `${community.logoSize}px`, 
              height: `${community.logoSize}px` 
            }}
          />
          <div className="pulse-ring"></div>
          <div className="pulse-ring delay-1"></div>
          <div className="pulse-ring delay-2"></div>
        </div>

        <h2 className="loader-title">{community.name}</h2>
        <p className="loader-text">{loadingText}</p>
        
        {/* Barras de audio animadas */}
        <div className="audio-bars">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}

export default TransitionLoader;
