import MiniPlayer from './MiniPlayer';
import PlaylistSection from './PlaylistSection';
import EventCalendar from './EventCalendar';
import NewsSection from './NewsSection';
import CommunityDynamics from './CommunityDynamics';
import BenefitsSection from './BenefitsSection';
import './CommunityPage.css';

function CommunityPage({ community, onBack, hidePlayer = false }) {
  // Determinar qué sección especial mostrar según la comunidad
  const renderSpecialSection = () => {
    switch (community.id) {
      case 'electrohard':
        return community.events && (
          <EventCalendar 
            events={community.events} 
            accentColor={community.color}
            mainWhatsappLink={community.mainWhatsappLink}
          />
        );
      case 'loop':
        return community.news && (
          <NewsSection 
            news={community.news} 
            accentColor={community.color}
          />
        );
      case 'cotorravers':
        return community.communityConfig && (
          <CommunityDynamics 
            instagramLink={community.communityConfig.instagramLink}
            instagramHandle={community.communityConfig.instagramHandle}
            communityLink={community.communityConfig.communityLink}
            dynamics={community.communityConfig.dynamics}
            accentColor={community.color}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div 
      className="community-page"
      style={{
        '--accent-color': community.color,
        '--accent-rgb': community.colorRgb
      }}
    >
      {/* Header con botón volver */}
      <header className="page-header">
        <button className="back-button" onClick={onBack}>
          ← Volver
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-glow"></div>
        <div className="hero-glow-ring"></div>
        <div className="hero-content">
          <div className="logo-container">
            <img 
              src={community.logo} 
              alt={community.name} 
              className="hero-logo"
              style={{ '--logo-size': `${(community.logoSize || 180) * 1.8}px` }}
            />
          </div>
          <h1 className="hero-title">{community.name}</h1>
          <p className="hero-tagline">{community.tagline}</p>
        </div>
      </section>

      {/* Descripción */}
      <section className="description-section">
        <div className="container">
          <h2 className="section-title">Sobre Nosotros</h2>
          <p className="description-text">{community.description}</p>
          
          <div className="genres-container">
            <h3 className="genres-title">Géneros que movemos</h3>
            <div className="genres-list">
              {community.genres.map((genre, index) => (
                <span key={index} className="genre-tag">{genre}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios de la comunidad */}
      {community.benefits && community.benefits.length > 0 && (
        <BenefitsSection 
          benefits={community.benefits}
          accentColor={community.color}
        />
      )}

      {/* Sección especial según comunidad */}
      <section className="special-section">
        <div className="container">
          {renderSpecialSection()}
        </div>
      </section>

      {/* Sección de contenido */}
      <section className="content-section">
        <div className="container">
          {/* Playlists multi-plataforma */}
          {community.playlists && community.playlists.length > 0 && (
            <PlaylistSection 
              playlists={community.playlists} 
              accentColor={community.color}
            />
          )}
        </div>
      </section>

      {/* Redes sociales */}
      <section className="social-section">
        <div className="container">
          <h2 className="section-title">Conéctate</h2>
          <div className="social-links">
            {community.socialLinks.instagram && (
              <a href={community.socialLinks.instagram} className="social-link" target="_blank" rel="noopener noreferrer">
                <span className="social-icon">📷</span>
                Instagram
              </a>
            )}
            {community.socialLinks.discord && (
              <a href={community.socialLinks.discord} className="social-link" target="_blank" rel="noopener noreferrer">
                <span className="social-icon">💬</span>
                Discord
              </a>
            )}
            {community.socialLinks.spotify && (
              <a href={community.socialLinks.spotify} className="social-link" target="_blank" rel="noopener noreferrer">
                <span className="social-icon">🎧</span>
                Spotify
              </a>
            )}
            {community.socialLinks.twitter && (
              <a href={community.socialLinks.twitter} className="social-link" target="_blank" rel="noopener noreferrer">
                <span className="social-icon">🐦</span>
                Twitter
              </a>
            )}
            {community.socialLinks.tiktok && (
              <a href={community.socialLinks.tiktok} className="social-link" target="_blank" rel="noopener noreferrer">
                <span className="social-icon">📱</span>
                TikTok
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="page-footer">
        <p>Parte de las Comunidades Electrónicas de Chile 🇨🇱</p>
      </footer>

      {/* Reproductor de la comunidad (solo si no hay uno global) */}
      {!hidePlayer && (
        <MiniPlayer 
          trackUrl={community.soundcloudUrl} 
          accentColor={community.color}
          startTime={community.startTime || 0}
        />
      )}
    </div>
  );
}

export default CommunityPage;
