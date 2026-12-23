import type { CSSProperties } from 'react';
import { Quote, Star } from 'lucide-react';
import { siteConfig } from '../config/site';

export function Testimonials() {
  const section = siteConfig.testimonialsSection;

  return (
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container testimonials-grid">
        <div className="testimonials-copy" data-reveal>
          <span className="eyebrow">{section.eyebrow}</span>
          <h2 id="testimonials-title" className="section-title">
            {section.titleBefore}{' '}
            <span className="text-gradient">{section.titleHighlight}</span>
          </h2>
          <p className="section-desc">{section.description}</p>
        </div>

        <div
          className="testimonial-empty"
          data-reveal
          style={{ '--reveal-delay': '110ms' } as CSSProperties}
        >
          <div className="testimonial-empty-top">
            <span className="quote-mark" aria-hidden="true">
              <Quote size={26} />
            </span>
            <span className="testimonial-status">
              <span className="status-dot" aria-hidden="true" />
              {section.status}
            </span>
          </div>

          <div className="testimonial-stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} size={18} strokeWidth={1.5} />
            ))}
          </div>

          <blockquote>
            <p>{section.emptyMessage}</p>
          </blockquote>

          <div className="testimonial-empty-foot">
            <span className="testimonial-empty-icon" aria-hidden="true">
              <Quote size={15} />
            </span>
            <span>{section.emptyNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
