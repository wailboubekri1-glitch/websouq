import type { CSSProperties } from 'react';
import {
  ArrowLeft,
  CircleCheck,
  MapPin,
  MessageCircle,
  MousePointerClick,
  Smartphone,
  Sparkles,
  Target,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { siteConfig } from '../config/site';
import { LogoMark } from './Brand';

const iconMap: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  cursor: MousePointerClick,
  smartphone: Smartphone,
  target: Target,
  message: MessageCircle,
  pin: MapPin,
};

type WhyUsProps = {
  onRequest: () => void;
};

export function WhyUs({ onRequest }: WhyUsProps) {
  const { whySection, features } = siteConfig;

  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="container why-layout">
        <div className="why-aside" data-reveal>
          <span className="eyebrow">{whySection.eyebrow}</span>
          <h2 id="why-title" className="section-title">
            {whySection.titleBefore}{' '}
            <span className="text-gradient why-brand-gradient" dir="ltr">
              {whySection.titleHighlight}
            </span>
          </h2>
          <p className="section-desc">{whySection.description}</p>

          <button type="button" className="btn btn-primary why-cta" onClick={onRequest}>
            {whySection.cta}
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div className="why-signature">
            <LogoMark size={44} />
            <div>
              <span className="why-signature-label">WebSouq</span>
              <strong dir="ltr">{whySection.footnote}</strong>
            </div>
          </div>
        </div>

        <div className="why-features">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] ?? Sparkles;

            return (
              <article
                key={feature.title}
                className="why-card"
                data-reveal
                style={{ '--reveal-delay': `${(index % 2) * 80 + Math.floor(index / 2) * 40}ms` } as CSSProperties}
              >
                <div className="why-card-top">
                  <span className="why-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <CircleCheck className="why-check" size={19} aria-hidden="true" />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
