import { useState } from 'react';
import './NewsSection.css';

function NewsSection({ news = [], accentColor = '#ff2d2d' }) {
  const [expandedNews, setExpandedNews] = useState(null);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Hoy';
    if (diffDays === 1) return 'Ayer';
    if (diffDays < 7) return `Hace ${diffDays} días`;
    
    return date.toLocaleDateString('es-CL', { day: 'numeric', month: 'short' });
  };

  const sortedNews = [...news].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="news-section" style={{ '--news-accent': accentColor }}>
      <h2 className="news-title">
        <span className="news-icon">📰</span>
        <span className="title-text">NOTICIAS & INFO</span>
      </h2>

      {sortedNews.length > 0 ? (
        <div className="news-grid">
          {sortedNews.map((item, index) => (
            <article 
              key={item.id || index} 
              className={`news-card ${item.featured ? 'featured' : ''} ${expandedNews === item.id ? 'expanded' : ''}`}
              onClick={() => setExpandedNews(expandedNews === item.id ? null : item.id)}
            >
              {item.image && (
                <div className="news-image">
                  <img src={item.image} alt={item.title} />
                  {item.tag && <span className="news-tag">{item.tag}</span>}
                </div>
              )}
              
              <div className="news-content">
                <div className="news-meta">
                  <span className="news-date">{formatDate(item.date)}</span>
                  {item.category && <span className="news-category">{item.category}</span>}
                </div>
                
                <h3 className="news-headline">{item.title}</h3>
                
                <p className={`news-excerpt ${expandedNews === item.id ? 'expanded' : ''}`}>
                  {item.excerpt}
                </p>

                {expandedNews === item.id && item.content && (
                  <div className="news-full-content">
                    <p>{item.content}</p>
                    
                    {item.lineup && (
                      <div className="event-lineup">
                        <h4>Line-up</h4>
                        <div className="lineup-grid">
                          {item.lineup.map((artist, i) => (
                            <span key={i} className="artist-name">{artist}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {item.details && (
                      <div className="event-details">
                        {item.details.date && (
                          <div className="detail-item">
                            <span className="detail-icon">📅</span>
                            <span>{item.details.date}</span>
                          </div>
                        )}
                        {item.details.venue && (
                          <div className="detail-item">
                            <span className="detail-icon">📍</span>
                            <span>{item.details.venue}</span>
                          </div>
                        )}
                        {item.details.time && (
                          <div className="detail-item">
                            <span className="detail-icon">🕐</span>
                            <span>{item.details.time}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="news-actions">
                  {item.ticketLink && (
                    <a 
                      href={item.ticketLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="action-btn ticket-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>🎫</span>
                      Comprar Tickets
                    </a>
                  )}
                  {item.moreInfoLink && (
                    <a 
                      href={item.moreInfoLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="action-btn info-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>ℹ️</span>
                      Más Info
                    </a>
                  )}
                  {!item.ticketLink && !item.moreInfoLink && (
                    <button className="read-more-btn">
                      {expandedNews === item.id ? 'Ver menos' : 'Leer más'}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="no-news">
          <span className="no-news-icon">📭</span>
          <p>No hay noticias por ahora</p>
          <p className="no-news-sub">¡Mantente atento a nuestras redes!</p>
        </div>
      )}
    </div>
  );
}

export default NewsSection;
