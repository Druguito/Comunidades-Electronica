import { communities } from '../data/communities';
import './CommunitySelector.css';

function CommunitySelector({ onSelect, isMusicPlaying = false }) {
  return (
    <div className="selector-container">
      <header className="selector-header">
        <h1 className="main-title">
          <span className="title-line">COMUNIDADES</span>
          <span className="title-line accent">ELECTRÓNICA</span>
          <span className="title-line small">CHILE</span>
        </h1>
        <p className="subtitle">Elige tu tribu</p>
      </header>

      <div className="cards-container">
        {communities.map((community) => (
          <div
            key={community.id}
            className={`community-card ${isMusicPlaying ? 'beat-pulse' : ''}`}
            style={{
              '--accent-color': community.color,
              '--accent-rgb': community.colorRgb
            }}
            onClick={() => onSelect(community)}
          >
            <div className="card-glow"></div>
            <div className="card-content">
              <div 
                className="logo-container"
                style={{ 
                  width: `${community.logoSize}px`, 
                  height: `${community.logoSize}px` 
                }}
              >
                <img 
                  src={community.logo} 
                  alt={community.name}
                  className="community-logo"
                />
              </div>
              <h2 className="community-name">{community.name}</h2>
              <p className="community-tagline">{community.tagline}</p>
              <div className="card-arrow">→</div>
            </div>
          </div>
        ))}
      </div>

      <footer className="selector-footer">
        <p>Techno • House • Trance • Hardstyle • Drum & Bass • Y más...</p>
      </footer>
    </div>
  );
}

export default CommunitySelector;
