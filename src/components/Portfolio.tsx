import { useCallback, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { ArrowLeft, Info, Maximize2 } from 'lucide-react';
import { siteConfig } from '../config/site';
import type { PortfolioStore } from '../config/site';
import { ProjectModal } from './ProjectModal';
import { SectionIntro } from './SectionIntro';
import { StorePreview } from './StorePreview';

type PortfolioProps = {
  onRequestService: (serviceTitle?: string, detail?: string) => void;
};

export function Portfolio({ onRequestService }: PortfolioProps) {
  const { portfolioSection, portfolio } = siteConfig;
  const [selected, setSelected] = useState<PortfolioStore | null>(null);

  const closeModal = useCallback(() => setSelected(null), []);

  const handleRequestFromModal = useCallback(
    (store: PortfolioStore) => {
      onRequestService(
        'تصميم المتاجر الإلكترونية',
        `أرغب في متجر مشابه لنموذج «${store.title}» (نموذج تجريبي).`,
      );
      setSelected(null);
    },
    [onRequestService],
  );

  const openWithKeyboard = (event: KeyboardEvent<HTMLElement>, store: PortfolioStore) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelected(store);
    }
  };

  return (
    <section id="work" className="section portfolio" aria-labelledby="work-title">
      <div className="container">
        <SectionIntro
          eyebrow={portfolioSection.eyebrow}
          titleBefore={portfolioSection.titleBefore}
          titleHighlight={portfolioSection.titleHighlight}
          description={portfolioSection.description}
          titleId="work-title"
        />

        <div className="demo-notice" role="note" data-reveal>
          <span className="demo-notice-icon" aria-hidden="true">
            <Info size={20} />
          </span>
          <p>
            <strong>تنبيه مهم:</strong> {portfolioSection.disclaimer}
          </p>
        </div>

        <div className="portfolio-grid">
          {portfolio.map((store, index) => (
            <article
              key={store.id}
              className="portfolio-card"
              role="button"
              tabIndex={0}
              aria-label={`${store.title} — ${portfolioSection.demoBadge}. اضغط لمعاينة النموذج`}
              onClick={() => setSelected(store)}
              onKeyDown={(event) => openWithKeyboard(event, store)}
              data-reveal
              style={{ '--reveal-delay': `${(index % 2) * 90}ms` } as CSSProperties}
            >
              <div className="portfolio-frame">
                <div className="portfolio-chrome" aria-hidden="true">
                  <span className="chrome-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="portfolio-demo-tag">
                    <span className="demo-dot" />
                    {portfolioSection.demoBadge} · {store.demoNo}
                  </span>
                </div>

                <div className="portfolio-preview">
                  <StorePreview store={store} />
                  <span className="portfolio-zoom" aria-hidden="true">
                    <Maximize2 size={16} />
                    معاينة النموذج
                  </span>
                </div>
              </div>

              <div className="portfolio-meta">
                <span className="portfolio-category">{store.category}</span>
                <h3>{store.title}</h3>
                <p>{store.description}</p>

                <div className="portfolio-foot">
                  <ul className="portfolio-tags" aria-label="خصائص النموذج">
                    {store.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <span className="text-link portfolio-more" aria-hidden="true">
                    شاهد النموذج
                    <ArrowLeft size={16} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected ? (
        <ProjectModal
          store={selected}
          onClose={closeModal}
          onRequest={handleRequestFromModal}
        />
      ) : null}
    </section>
  );
}
