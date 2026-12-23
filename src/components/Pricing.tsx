import type { CSSProperties } from 'react';
import { ArrowLeft, Check, Info } from 'lucide-react';
import { siteConfig } from '../config/site';
import { SectionIntro } from './SectionIntro';

type PricingProps = {
  onRequestPackage: (packageName: string) => void;
};

export function Pricing({ onRequestPackage }: PricingProps) {
  const { pricingSection, packages } = siteConfig;

  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-title">
      <div className="container">
        <SectionIntro
          eyebrow={pricingSection.eyebrow}
          titleBefore={pricingSection.titleBefore}
          titleHighlight={pricingSection.titleHighlight}
          description={pricingSection.description}
          titleId="pricing-title"
          align="center"
        />

        <div className="pricing-grid">
          {packages.map((pkg, index) => (
            <article
              key={pkg.id}
              className={`price-card ${pkg.featured ? 'is-featured' : ''}`.trim()}
              data-reveal
              style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
            >
              {pkg.badge ? <span className="price-badge">{pkg.badge}</span> : null}

              <div className="price-head">
                <span className="price-latin" dir="ltr">
                  {pkg.name}
                </span>
                <span className="price-arabic">{pkg.arabicName}</span>
              </div>

              <p className="price-tagline">{pkg.tagline}</p>

              <div className="price-block">
                <span className="price-label">{pkg.priceLabel}</span>
                <span className="price-note">{pkg.priceNote}</span>
              </div>

              <div className="price-divider" aria-hidden="true" />

              <ul className="price-features" aria-label={`ما تشمله باقة ${pkg.name}`}>
                {pkg.features.map((feature) => (
                  <li key={feature}>
                    <span className="price-check" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`btn ${pkg.featured ? 'btn-primary' : 'btn-secondary'} btn-block price-cta`}
                onClick={() => onRequestPackage(pkg.name)}
                aria-label={`${pkg.cta} — باقة ${pkg.name}`}
              >
                {pkg.cta}
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <p className="pricing-note" data-reveal>
          <Info size={18} aria-hidden="true" />
          <span>{pricingSection.note}</span>
        </p>
      </div>
    </section>
  );
}
