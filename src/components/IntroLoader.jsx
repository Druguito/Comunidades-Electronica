import { useState, useEffect } from 'react';
import './IntroLoader.css';

function IntroLoader({ onReady, onUserInteraction }) {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [loadingText, setLoadingText] = useState('Conectando...');
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (!hasInteracted) return;
    
    const timer1 = setTimeout(() => setLoadingText('Cargando música...'), 600);
    const timer2 = setTimeout(() => setLoadingText('Entrando a la escena...'), 1500);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [hasInteracted]);

  const handleEnterClick = () => {
    setHasInteracted(true);
    if (onUserInteraction) {
      onUserInteraction();
    }
  };

  const handleMusicStart = () => {
    setLoadingText('¡Bienvenido!');
    setFadeOut(true);
    setTimeout(() => {
      onReady();
    }, 800);
  };

  // Exponer la función para que App.jsx pueda llamarla
  useEffect(() => {
    window.__introMusicReady = handleMusicStart;
    return () => {
      delete window.__introMusicReady;
    };
  }, []);

  return (
    <div className={`intro-loader ${fadeOut ? 'fade-out' : ''}`}>
      {/* Fondo animado */}
      <div className="intro-bg">
        <div className="grid-lines"></div>
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
      </div>

      {/* Contenido */}
      <div className="intro-content">
        <div className="intro-logo-container">
          <div className="intro-rings">
            <div className="ring ring-1"></div>
            <div className="ring ring-2"></div>
            <div className="ring ring-3"></div>
          </div>
          
          <div className="intro-text-logo">
            <span className="logo-line line-1">COMUNIDADES</span>
            <span className="logo-line line-2">ELECTRÓNICA</span>
            <span className="logo-line line-3">CHILE</span>
          </div>
        </div>

        {!hasInteracted ? (
          <button className="enter-btn" onClick={handleEnterClick}>
            <span className="enter-icon">🎧</span>
            <span className="enter-text">ENTRAR</span>
            <span className="enter-sub">Click para iniciar con sonido</span>
          </button>
        ) : (
          <>
            <p className="intro-loading-text">{loadingText}</p>
            
            {/* Barras de audio */}
            <div className="intro-audio-bars">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default IntroLoader;
