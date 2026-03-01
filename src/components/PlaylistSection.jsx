import { useState } from 'react';
import './PlaylistSection.css';

const PLATFORM_CONFIG = {
  soundcloud: {
    name: 'SoundCloud',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.255-2.154c-.01-.057-.05-.1-.099-.1zm-.899.828c-.06 0-.091.037-.104.094L0 14.479l.172 1.283c.013.06.044.094.104.094.058 0 .09-.038.104-.094l.21-1.283-.21-1.332c-.014-.057-.046-.094-.104-.094zm1.945-1.089c-.066 0-.12.049-.124.118l-.204 2.397.204 2.305c.004.063.058.118.124.118s.115-.055.125-.118l.226-2.305-.226-2.397c-.01-.069-.059-.118-.125-.118zm.889-.166c-.078 0-.14.058-.145.138l-.193 2.563.193 2.406c.005.074.067.138.145.138.074 0 .139-.064.145-.138l.214-2.406-.214-2.563c-.006-.08-.071-.138-.145-.138zm.898-.125c-.088 0-.159.074-.164.157l-.182 2.688.182 2.455c.005.088.076.157.164.157.086 0 .157-.069.163-.157l.203-2.455-.203-2.688c-.006-.083-.077-.157-.163-.157zm.964-.125c-.098 0-.176.074-.182.177l-.172 2.813.172 2.506c.006.098.084.177.182.177.096 0 .176-.079.182-.177l.19-2.506-.19-2.813c-.006-.103-.086-.177-.182-.177zm.946-.136c-.11 0-.195.085-.199.196l-.162 2.949.162 2.545c.004.107.089.196.199.196.108 0 .194-.089.199-.196l.178-2.545-.178-2.949c-.005-.111-.091-.196-.199-.196zm1.01-.105c-.118 0-.211.094-.214.216l-.162 3.054.162 2.582c.003.118.096.216.214.216.117 0 .213-.098.217-.216l.179-2.582-.179-3.054c-.004-.122-.1-.216-.217-.216zm.958-.199c-.13 0-.233.108-.238.236l-.152 3.253.152 2.618c.005.128.108.236.238.236.128 0 .232-.108.238-.236l.167-2.618-.167-3.253c-.006-.128-.11-.236-.238-.236zm5.454-.314c-.267 0-.52.039-.758.112-.158-1.791-1.657-3.188-3.493-3.188-.483 0-.958.101-1.381.29-.169.075-.214.152-.214.302v6.556c0 .156.133.295.296.305h5.55c1.146 0 2.075-.929 2.075-2.072s-.929-2.074-2.075-2.074v-.001z"/>
      </svg>
    )
  },
  youtube: {
    name: 'YT Music',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228 18.228 15.432 18.228 12 15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"/>
      </svg>
    )
  },
  spotify: {
    name: 'Spotify',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    )
  },
  applemusic: {
    name: 'Apple Music',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.997 6.124c0-.738-.065-1.47-.24-2.19-.317-1.31-1.062-2.31-2.18-3.043C21.003.517 20.373.285 19.7.164c-.517-.093-1.038-.135-1.564-.15-.04-.003-.083-.01-.124-.013H5.988c-.152.01-.303.017-.455.026C4.786.07 4.043.15 3.34.428 2.004.958 1.04 1.88.475 3.208c-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.802.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03c.525 0 1.048-.034 1.57-.1.823-.106 1.597-.35 2.296-.81.84-.553 1.472-1.287 1.88-2.208.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.042-1.785-.475-2.133-1.316-.295-.71-.076-1.597.546-2.103.39-.32.848-.494 1.34-.586.376-.07.758-.12 1.13-.208.24-.058.344-.164.355-.406.002-.045.003-.092.003-.138V9.56c0-.088-.013-.168-.106-.194-.042-.012-.088-.018-.133-.023-.438-.05-.877-.097-1.316-.14-1.075-.105-2.15-.2-3.226-.29-1.06-.093-2.12-.173-3.18-.26-.054-.004-.108-.01-.162-.01-.094-.003-.15.04-.16.135-.006.054-.01.11-.01.164v6.586c0 .235-.004.47-.07.7-.142.492-.43.887-.882 1.154-.32.19-.673.29-1.042.334-.437.052-.87.032-1.29-.107-.69-.23-1.174-.678-1.377-1.39-.136-.476-.088-.94.14-1.38.27-.527.692-.887 1.232-1.097.342-.133.7-.2 1.063-.254.345-.052.693-.093 1.035-.164.243-.05.347-.162.36-.407.004-.055.004-.11.004-.166 0-2.728.002-5.455 0-8.183 0-.155.023-.294.126-.414.078-.092.178-.138.29-.152.148-.02.296-.036.445-.048 1.168-.098 2.336-.19 3.504-.282l3.2-.257 2.282-.18.456-.035c.155-.012.27.05.335.19.038.082.053.172.053.262.002.208 0 .414 0 .622z"/>
      </svg>
    )
  }
};

// Renderizar embed según plataforma
function PlaylistEmbed({ platform, id }) {
  switch (platform) {
    case 'soundcloud':
      return (
        <iframe
          width="100%"
          height="300"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(id)}&color=%23ff00ff&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`}
        />
      );
    case 'youtube':
      return (
        <div className="youtube-music-link">
          <div className="ytm-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228 18.228 15.432 18.228 12 15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"/>
            </svg>
          </div>
          <p className="ytm-text">YouTube Music no permite embeds</p>
          <a 
            href={`https://music.youtube.com/playlist?list=${id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ytm-button"
          >
            <span>Abrir en YouTube Music</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
            </svg>
          </a>
        </div>
      );
    case 'spotify':
      return (
        <iframe
          style={{ borderRadius: '12px' }}
          src={`https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0`}
          width="100%"
          height="352"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      );
    case 'applemusic':
      return (
        <iframe
          allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
          frameBorder="0"
          height="450"
          style={{ width: '100%', overflow: 'hidden', borderRadius: '10px' }}
          sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
          src={`https://embed.music.apple.com/us/playlist/${id}?app=music`}
        />
      );
    default:
      return null;
  }
}

function PlaylistSection({ playlists, accentColor = '#ff00ff' }) {
  // Detectar si es formato nuevo (array) o antiguo (objeto)
  const isArrayFormat = Array.isArray(playlists);
  
  // Para formato antiguo, convertir a array
  const playlistArray = isArrayFormat 
    ? playlists 
    : Object.entries(playlists)
        .filter(([_, value]) => value)
        .map(([platform, id]) => ({ 
          name: PLATFORM_CONFIG[platform]?.name || platform, 
          platform, 
          id 
        }));

  // Agrupar playlists por plataforma
  const platformGroups = playlistArray.reduce((acc, playlist) => {
    if (!acc[playlist.platform]) {
      acc[playlist.platform] = [];
    }
    acc[playlist.platform].push(playlist);
    return acc;
  }, {});

  const availablePlatforms = Object.keys(platformGroups);
  const [activePlatform, setActivePlatform] = useState(availablePlatforms[0] || 'spotify');
  const [activePlaylistIndex, setActivePlaylistIndex] = useState(0);

  if (playlistArray.length === 0) return null;

  const currentPlaylists = platformGroups[activePlatform] || [];
  const activePlaylist = currentPlaylists[activePlaylistIndex];

  const handlePlatformChange = (platform) => {
    setActivePlatform(platform);
    setActivePlaylistIndex(0);
  };

  return (
    <div className="playlist-section" style={{ '--playlist-accent': accentColor }}>
      <h2 className="playlist-title">
        <span className="title-glow">PLAYLISTS</span>
      </h2>
      
      {/* Selector de plataformas */}
      <div className="platform-selector">
        {availablePlatforms.map((platform) => (
          <button
            key={platform}
            className={`platform-btn ${activePlatform === platform ? 'active' : ''}`}
            onClick={() => handlePlatformChange(platform)}
            title={PLATFORM_CONFIG[platform]?.name}
          >
            <span className="platform-icon">
              {PLATFORM_CONFIG[platform]?.icon}
            </span>
            <span className="platform-label">{PLATFORM_CONFIG[platform]?.name}</span>
            <span className="playlist-count">{platformGroups[platform].length}</span>
          </button>
        ))}
      </div>

      {/* Tabs de playlists dentro de la plataforma */}
      {currentPlaylists.length > 1 && (
        <div className="playlist-tabs">
          {currentPlaylists.map((playlist, index) => (
            <button
              key={index}
              className={`playlist-tab ${activePlaylistIndex === index ? 'active' : ''}`}
              onClick={() => setActivePlaylistIndex(index)}
            >
              {playlist.name}
            </button>
          ))}
        </div>
      )}

      {/* Embed de la playlist activa */}
      {activePlaylist && (
        <div className="playlist-embed-container">
          <PlaylistEmbed 
            platform={activePlaylist.platform} 
            id={activePlaylist.id} 
          />
        </div>
      )}
    </div>
  );
}

export default PlaylistSection;
