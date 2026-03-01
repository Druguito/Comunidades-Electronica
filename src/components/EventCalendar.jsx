import { useState } from 'react';
import './EventCalendar.css';

function EventCalendar({ events = [], accentColor = '#39ff14', mainWhatsappLink }) {
  const [expandedEvent, setExpandedEvent] = useState(null);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const options = { weekday: 'short', day: 'numeric', month: 'short' };
    return date.toLocaleDateString('es-CL', options);
  };

  const isUpcoming = (dateStr) => {
    return new Date(dateStr) >= new Date();
  };

  const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
  const upcomingEvents = sortedEvents.filter(e => isUpcoming(e.date));
  const pastEvents = sortedEvents.filter(e => !isUpcoming(e.date)).reverse();

  return (
    <div className="event-calendar" style={{ '--event-accent': accentColor }}>
      <h2 className="calendar-title">
        <span className="calendar-icon">📅</span>
        <span className="title-text">CALENDARIO DE EVENTOS</span>
      </h2>

      {/* Botón grupo principal */}
      {mainWhatsappLink && mainWhatsappLink !== '#' && (
        <div className="main-group-cta">
          <a 
            href={mainWhatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="main-whatsapp-btn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span>Unirse al Grupo Principal</span>
          </a>
        </div>
      )}

      {upcomingEvents.length > 0 && (
        <div className="events-section">
          <h3 className="section-label upcoming">
            <span className="pulse-dot"></span>
            Próximos Eventos
          </h3>
          <div className="events-list">
            {upcomingEvents.map((event, index) => (
              <div 
                key={event.id || index} 
                className={`event-card ${expandedEvent === event.id ? 'expanded' : ''}`}
                onClick={() => setExpandedEvent(expandedEvent === event.id ? null : event.id)}
              >
                <div className="event-header">
                  <div className="event-date-badge">
                    <span className="date-day">{new Date(event.date).getDate()}</span>
                    <span className="date-month">{new Date(event.date).toLocaleDateString('es-CL', { month: 'short' })}</span>
                  </div>
                  <div className="event-info">
                    <h4 className="event-name">{event.name}</h4>
                    <p className="event-venue">
                      <span className="venue-icon">📍</span>
                      {event.venueMapLink ? (
                        <a 
                          href={event.venueMapLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="venue-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {event.venue}
                        </a>
                      ) : event.venue}
                    </p>
                    <p className="event-time">
                      <span className="time-icon">🕐</span>
                      {event.time}
                    </p>
                  </div>
                  <div className="expand-indicator">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {expandedEvent === event.id && (
                  <div className="event-details">
                    {event.image && (
                      <div className="event-image-container">
                        <img src={event.image} alt={event.name} className="event-image" />
                      </div>
                    )}
                    {event.description && (
                      <p className="event-description">{event.description}</p>
                    )}
                    {event.lineup && event.lineup.length > 0 && (
                      <div className="event-lineup">
                        <span className="lineup-label">Line-up:</span>
                        <span className="lineup-artists">{event.lineup.join(' • ')}</span>
                      </div>
                    )}
                    {event.price && (
                      <p className="event-price">
                        <span className="price-icon">💵</span>
                        {event.price}
                      </p>
                    )}
                    <div className="event-actions">
                      {event.ticketLink && event.ticketLink !== '#' && (
                        <a 
                          href={event.ticketLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="action-btn ticket-btn"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>🎫</span>
                          Comprar Entrada
                        </a>
                      )}
                      {event.whatsappLink && event.whatsappLink !== '#' && (
                        <a 
                          href={event.whatsappLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="action-btn whatsapp-btn"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                          Grupo del Evento
                        </a>
                      )}
                      {event.previewLink && (
                        <a 
                          href={event.previewLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="action-btn preview-btn"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>📸</span>
                          Ver Preview
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {pastEvents.length > 0 && (
        <div className="events-section past-section">
          <h3 className="section-label past">Eventos Pasados</h3>
          <div className="events-list past-list">
            {pastEvents.slice(0, 3).map((event, index) => (
              <div key={event.id || index} className="event-card past">
                <div className="event-header">
                  <div className="event-date-badge">
                    <span className="date-day">{new Date(event.date).getDate()}</span>
                    <span className="date-month">{new Date(event.date).toLocaleDateString('es-CL', { month: 'short' })}</span>
                  </div>
                  <div className="event-info">
                    <h4 className="event-name">{event.name}</h4>
                    <p className="event-venue">
                      <span className="venue-icon">📍</span>
                      {event.venue}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {events.length === 0 && (
        <div className="no-events">
          <span className="no-events-icon">📭</span>
          <p>No hay eventos programados por ahora</p>
          <p className="no-events-sub">¡Mantente atento a nuestras redes!</p>
        </div>
      )}
    </div>
  );
}

export default EventCalendar;
