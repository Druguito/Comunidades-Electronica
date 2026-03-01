import { useState, useRef, useEffect } from 'react';
import './MiniPlayer.css';

function MiniPlayer({ trackUrl, accentColor = '#ff00ff', startTime = 0, onPlayStateChange, autoPlay = false }) {
  const iframeRef = useRef(null);
  const hasAutoPlayedRef = useRef(false); // Usar ref para evitar problemas con closures
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false); // Empieza expandido
  const [trackInfo, setTrackInfo] = useState({ title: 'Cargando...', artist: '' });
  const [progress, setProgress] = useState(0);
  const [widget, setWidget] = useState(null);
  const [isReady, setIsReady] = useState(false);

  const embedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}&color=%23${accentColor.replace('#', '')}&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false`;

  // Función para sincronizar estado con el widget real
  const syncPlayState = (w) => {
    w.isPaused((paused) => {
      setIsPlaying(!paused);
    });
  };

  // Notificar cambios de estado de reproducción
  useEffect(() => {
    if (onPlayStateChange) {
      onPlayStateChange(isPlaying);
    }
  }, [isPlaying, onPlayStateChange]);

  // Minimizar al hacer scroll
  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // Si scrollea más de 100px hacia abajo, minimizar
      if (currentScrollY > lastScrollY + 50 && currentScrollY > 150) {
        setIsMinimized(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://w.soundcloud.com/player/api.js';
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (iframeRef.current && window.SC) {
        const w = window.SC.Widget(iframeRef.current);
        setWidget(w);

        w.bind(window.SC.Widget.Events.READY, () => {
          setIsReady(true);
          w.getCurrentSound((sound) => {
            if (sound) {
              setTrackInfo({
                title: sound.title || 'Track',
                artist: sound.user?.username || ''
              });
            }
          });

          if (startTime > 0) {
            w.seekTo(startTime * 1000);
          }
          
          // Auto-play cuando el widget está listo (solo una vez y si autoPlay está habilitado)
          if (autoPlay && !hasAutoPlayedRef.current) {
            hasAutoPlayedRef.current = true;
            setTimeout(() => {
              w.play();
              syncPlayState(w);
            }, 100);
          }
        });

        w.bind(window.SC.Widget.Events.PLAY, () => setIsPlaying(true));
        w.bind(window.SC.Widget.Events.PAUSE, () => setIsPlaying(false));
        
        w.bind(window.SC.Widget.Events.PLAY_PROGRESS, (data) => {
          setProgress(data.relativePosition * 100);
        });
      }
    };

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [trackUrl, startTime, autoPlay]);

  const togglePlay = () => {
    if (widget) {
      widget.toggle();
      // Pequeño delay para sincronizar estado después del toggle
      setTimeout(() => syncPlayState(widget), 100);
    }
  };
  
  const toggleMute = () => {
    if (widget) {
      widget.setVolume(isMuted ? 100 : 0);
      setIsMuted(!isMuted);
    }
  };

  const skip = (seconds) => {
    if (widget) {
      widget.getPosition((pos) => {
        widget.seekTo(pos + (seconds * 1000));
      });
    }
  };

  const handleExpand = () => {
    setIsMinimized(false);
    // Reanudar si estaba pausado
    if (widget && isReady) {
      widget.isPaused((paused) => {
        if (paused) {
          widget.play();
        }
      });
    }
  };

  const handleMinimize = () => {
    setIsMinimized(true);
  };

  return (
    <div 
      className={`mini-player ${isMinimized ? 'minimized' : ''}`}
      style={{ '--player-accent': accentColor }}
    >
      <iframe
        ref={iframeRef}
        width="100%"
        height="0"
        scrolling="no"
        frameBorder="no"
        allow="autoplay"
        src={embedUrl}
        style={{ display: 'none' }}
      ></iframe>

      {isMinimized ? (
        /* Vista minimizada */
        <div className="mini-view" onClick={handleExpand}>
          <span className={`mini-pulse ${isPlaying ? 'playing' : ''}`}></span>
          <span className="mini-label">MUSIC</span>
          <svg className="expand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </div>
      ) : (
        /* Vista expandida */
        <div className="expanded-view">
          {/* Botón minimizar */}
          <button className="minimize-btn" onClick={handleMinimize}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>

          {/* Barra de progreso */}
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>

          {/* Info del track */}
          <div className="track-info">
            <span className={`pulse-indicator ${isPlaying ? 'playing' : ''}`}></span>
            <span className="track-title">{trackInfo.title}</span>
          </div>

          {/* Controles */}
          <div className="control-buttons">
            <button className="ctrl-btn" onClick={() => skip(-10)} title="Retroceder 10s">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="11 17 6 12 11 7"/>
                <polyline points="18 17 13 12 18 7"/>
              </svg>
            </button>
            
            <button className="ctrl-btn play-btn" onClick={togglePlay}>
              {isPlaying ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1"/>
                  <rect x="14" y="4" width="4" height="16" rx="1"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
            </button>
            
            <button className="ctrl-btn" onClick={() => skip(10)} title="Adelantar 10s">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="13 17 18 12 13 7"/>
                <polyline points="6 17 11 12 6 7"/>
              </svg>
            </button>

            <button 
              className={`ctrl-btn ${isMuted ? 'muted' : ''}`} 
              onClick={toggleMute}
              title={isMuted ? 'Activar sonido' : 'Silenciar'}
            >
              {isMuted ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5L6 9H2v6h4l5 4V5z"/>
                  <line x1="23" y1="9" x2="17" y2="15"/>
                  <line x1="17" y1="9" x2="23" y2="15"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5L6 9H2v6h4l5 4V5z"/>
                  <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MiniPlayer;
