import { useState } from 'react';
import './BackgroundPlayer.css';

function BackgroundPlayer({ trackUrl }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  const embedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}&color=%23ff00ff&auto_play=true&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false`;

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  return (
    <div className={`background-player ${isMinimized ? 'minimized' : ''}`}>
      <div className="bg-player-header" onClick={toggleMinimize}>
        <div className="bg-player-info">
          <span className={`bg-pulse-dot ${isPlaying ? 'playing' : ''}`}></span>
          <span className="bg-player-label">
            {isMinimized ? '🎵' : 'Música Ambiente'}
          </span>
        </div>
        <button className="bg-minimize-btn">
          {isMinimized ? '▲' : '▼'}
        </button>
      </div>
      
      {!isMinimized && (
        <div className="bg-player-embed">
          <iframe
            width="100%"
            height="80"
            scrolling="no"
            frameBorder="no"
            allow="autoplay"
            src={embedUrl}
          ></iframe>
        </div>
      )}
    </div>
  );
}

export default BackgroundPlayer;
