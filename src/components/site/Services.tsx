import { ArrowUpRight } from "lucide-react";
import { serviceCards } from "@/data/site";

export function Services() {
  return (
    <section
      className="section-wrap services-section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="section-heading reveal">
        <div>
          <p className="eyebrow">
            OUR SERVICES <span>01 / 04</span>
          </p>
          <h2 id="services-title">
            Digital solutions <span>built for what’s next.</span>
          </h2>
        </div>
        <p className="section-intro">
          From powerful digital products to intelligent automation, we turn ideas into meaningful
          experiences.
        </p>
      </div>

      <div className="service-grid">
        {serviceCards.map((service, index) => {
          const Icon = service.icon;
          return (
            <article
              className={`service-card service-card-${service.visual} reveal`}
              key={service.title}
            >
              <div className="service-card-top">
                <span className="service-index">{service.index}</span>
                <ArrowUpRight className="service-arrow" aria-hidden="true" size={18} />
              </div>
              <div className="service-visual" aria-hidden="true">
                <span className="service-orb" />
                <span className="service-orbit" />
                <span className="service-icon-tile">
                  <Icon size={29} strokeWidth={1.6} />
                </span>
                <span className="service-visual-spark">✳</span>
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-details">
                  {service.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <a className="service-link" href="#contact">
                  Discuss this service <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </div>
              <span className="service-card-glow" style={{ animationDelay: `${index * 0.3}s` }} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
