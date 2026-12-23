import type { CSSProperties } from 'react';
import {
  ArrowLeft,
  Boxes,
  ClipboardList,
  Layers,
  LifeBuoy,
  Palette,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { siteConfig } from '../config/site';
import { SectionIntro } from './SectionIntro';

const iconMap: Record<string, LucideIcon> = {
  store: Store,
  palette: Palette,
  boxes: Boxes,
  clipboard: ClipboardList,
  smartphone: Smartphone,
  layers: Layers,
  lifebuoy: LifeBuoy,
};

type ServicesProps = {
  onRequestService: (serviceTitle: string) => void;
};

export function Services({ onRequestService }: ServicesProps) {
  const { servicesSection, services } = siteConfig;

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <SectionIntro
          eyebrow={servicesSection.eyebrow}
          titleBefore={servicesSection.titleBefore}
          titleHighlight={servicesSection.titleHighlight}
          description={servicesSection.description}
          titleId="services-title"
          className="services-intro"
        />

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Store;
            const featured = index === 0;

            return (
              <article
                key={service.id}
                className={`service-card ${featured ? 'service-card--featured' : ''}`.trim()}
                data-reveal
                style={{ '--reveal-delay': `${(index % 3) * 80}ms` } as CSSProperties}
              >
                <div className="service-copy">
                  <div className="service-top">
                    <span className="service-icon" aria-hidden="true">
                      <Icon size={24} strokeWidth={1.7} />
                    </span>
                    <span className="service-num" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <ul className="service-tags" aria-label="أبرز مخرجات الخدمة">
                    {service.tags.map((tag) => (
                      <li key={tag}>
                        <span className="tag-dot" aria-hidden="true" />
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="text-link service-link"
                    onClick={() => onRequestService(service.title)}
                  >
                    {servicesSection.cardCta}
                    <ArrowLeft size={16} aria-hidden="true" />
                  </button>
                </div>

                {featured ? (
                  <div className="service-showcase" aria-hidden="true">
                    <div className="ss-window">
                      <div className="ss-bar">
                        <span className="ss-dots">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="ss-address">store.websouq.dz</span>
                      </div>
                      <div className="ss-body">
                        <div className="ss-copy">
                          <span className="ss-chip">هوية بصرية</span>
                          <i className="ss-line ss-line--lg" />
                          <i className="ss-line" />
                          <i className="ss-line ss-line--sm" />
                          <span className="ss-cta">تسوّق الآن</span>
                        </div>
                        <div className="ss-art">
                          <span className="ss-orb" />
                          <span className="ss-card ss-card--one" />
                          <span className="ss-card ss-card--two" />
                          <span className="ss-card ss-card--three" />
                        </div>
                      </div>
                    </div>

                    <span className="ss-float ss-float--one">
                      <ShoppingBag size={14} />
                      واجهة متجر متناسقة
                    </span>
                    <span className="ss-float ss-float--two">
                      <Sparkles size={14} />
                      تفاصيل تليق بعلامتك
                    </span>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
