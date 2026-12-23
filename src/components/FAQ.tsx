import { useState } from 'react';
import { ArrowLeft, Plus } from 'lucide-react';
import { siteConfig } from '../config/site';

type FAQProps = {
  onRequest: () => void;
};

export function FAQ({ onRequest }: FAQProps) {
  const { faqSection, faqs } = siteConfig;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-aside" data-reveal>
          <span className="eyebrow">{faqSection.eyebrow}</span>
          <h2 id="faq-title" className="section-title">
            {faqSection.titleBefore}{' '}
            <span className="text-gradient">{faqSection.titleHighlight}</span>
          </h2>
          <p className="section-desc">{faqSection.description}</p>
          <button type="button" className="btn btn-secondary" onClick={onRequest}>
            {faqSection.cta}
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="faq-list" data-reveal>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div key={faq.question} className={`faq-item ${isOpen ? 'is-open' : ''}`.trim()}>
                <h3 className="faq-question">
                  <button
                    type="button"
                    id={buttonId}
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="faq-q-text">{faq.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  className="faq-panel"
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
