import { useState, useEffect } from 'react';
import './FloatingPlayer.css';

function FloatingPlayer({ community, isVisible }) {
  const [loaded, setLoaded] = useState(false);
  
  // Generar la URL del widget de SoundCloud
  const getEmbedUrl = (trackUrl, color) => {
    const colorHex = color.replace('#', '');
    return `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}&color=%23${colorHex}&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false`;
  };

  useEffect(() => {
    // Reset loaded state cuando cambia la comunidad
    setLoaded(false);
  }, [community?.id]);

  if (!community || !isVisible) return null;

  return (
    <div 
      className={`floating-player ${isVisible ? 'visible' : ''}`}
      style={{
        '--accent-color': community.color,
        '--accent-rgb': community.colorRgb
      }}
    >
      <div className="player-header">
        <div className="player-indicator">
          <span className="pulse-dot"></span>
          <span className="now-playing">Sonando ahora</span>
        </div>
        <span className="player-community">{community.name}</span>
      </div>
      <div className="player-embed">
        <iframe
          width="100%"
          height="80"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          src={getEmbedUrl(community.soundcloudUrl, community.color)}
          onLoad={() => setLoaded(true)}
        ></iframe>
        {!loaded && (
          <div className="player-loading">
            <div className="loading-spinner"></div>
            <span>Cargando...</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default FloatingPlayer;
