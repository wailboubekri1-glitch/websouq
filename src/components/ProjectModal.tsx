import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Info, X } from 'lucide-react';
import type { PortfolioStore } from '../config/site';
import { siteConfig } from '../config/site';
import { StorePreview } from './StorePreview';

type ProjectModalProps = {
  store: PortfolioStore;
  onClose: () => void;
  onRequest: (store: PortfolioStore) => void;
};

export function ProjectModal({ store, onClose, onRequest }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { portfolioSection } = siteConfig;

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const root = dialogRef.current;
      if (!root) return;

      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="project-modal-head">
          <div>
            <span className="modal-category">
              {store.category} · {portfolioSection.demoBadge}
            </span>
            <h3 id="project-modal-title">{store.title}</h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button modal-close"
            aria-label="إغلاق نافذة المعاينة"
            onClick={onClose}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-preview">
          <StorePreview store={store} priority />
        </div>

        <div className="modal-info">
          <p>{store.description}</p>

          <ul className="portfolio-tags modal-tags" aria-label="خصائص النموذج">
            {store.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className="modal-note">
            <Info size={18} aria-hidden="true" />
            <span>{portfolioSection.modalNote}</span>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-primary" onClick={() => onRequest(store)}>
              {portfolioSection.modalCta}
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              إغلاق المعاينة
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
