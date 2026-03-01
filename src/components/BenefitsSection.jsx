import './BenefitsSection.css';

function BenefitsSection({ benefits = [], accentColor = '#39ff14' }) {
  if (!benefits || benefits.length === 0) return null;

  return (
    <section className="benefits-section" style={{ '--benefit-accent': accentColor }}>
      <h2 className="benefits-title">
        <span className="title-icon">✨</span>
        <span>Beneficios de la Comunidad</span>
      </h2>
      <div className="benefits-grid">
        {benefits.map((benefit, index) => (
          <div 
            key={index} 
            className="benefit-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span className="benefit-icon">{benefit.icon}</span>
            <h4 className="benefit-name">{benefit.title}</h4>
            <p className="benefit-desc">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BenefitsSection;
