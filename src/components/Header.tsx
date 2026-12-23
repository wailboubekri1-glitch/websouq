import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { Brand } from './Brand';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { buildWhatsAppUrl, defaultWhatsAppMessage, runtimeConfig } from '../lib/settings';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const progressRef = useRef<HTMLSpanElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(doc.scrollTop > 24);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const sections = siteConfig.nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== 'Tab') return;

      const panel = menuPanelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeInside = panel.contains(document.activeElement);

      if (event.shiftKey && (!activeInside || document.activeElement === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!activeInside || document.activeElement === last)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, closeMenu]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`.trim()}>
        <span className="scroll-progress" ref={progressRef} aria-hidden="true" />
        <div className="container header-inner">
          <Brand />

          <nav className="desktop-nav" aria-label="التنقل الرئيسي">
            {siteConfig.nav.map((item) => {
              const id = item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${active === id ? 'is-active' : ''}`.trim()}
                  aria-current={active === id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <a href="#contact" className="btn btn-primary btn-sm header-cta">
              ابدأ مشروعك
              <ArrowLeft size={17} aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="menu-toggle"
              aria-label="فتح قائمة التنقل"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={23} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open
        ? createPortal(
            <div
              id="mobile-menu"
              className="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="قائمة التنقل"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeMenu(true);
              }}
            >
              <div className="mobile-menu-panel" ref={menuPanelRef}>
                <div className="mobile-menu-head">
                  <Brand onClick={() => closeMenu(false)} />
                  <button
                    ref={closeButtonRef}
                    type="button"
                    className="icon-button"
                    aria-label="إغلاق قائمة التنقل"
                    onClick={() => closeMenu(true)}
                  >
                    <X size={22} aria-hidden="true" />
                  </button>
                </div>

                <nav className="mobile-nav" aria-label="التنقل في الهاتف">
                  {siteConfig.nav.map((item, index) => {
                    const id = item.href.slice(1);
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        className={`mobile-nav-link ${active === id ? 'is-active' : ''}`.trim()}
                        onClick={() => closeMenu(false)}
                      >
                        <span className="mobile-nav-index">{String(index + 1).padStart(2, '0')}</span>
                        <span>{item.label}</span>
                        <ArrowLeft size={18} aria-hidden="true" />
                      </a>
                    );
                  })}
                </nav>

                <div className="mobile-menu-foot">
                  <a
                    href="#contact"
                    className="btn btn-primary btn-block"
                    onClick={() => closeMenu(false)}
                  >
                    أنشئ متجرك الآن
                    <ArrowLeft size={18} aria-hidden="true" />
                  </a>

                  <div className="mobile-socials" aria-label="روابط التواصل">
                    <a
                      href={buildWhatsAppUrl(defaultWhatsAppMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="تواصل معنا عبر واتساب"
                    >
                      <WhatsAppIcon size={20} />
                    </a>
                    <a
                      href={runtimeConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="إنستغرام WebSouq"
                    >
                      <InstagramIcon size={20} />
                    </a>
                    <a
                      href={runtimeConfig.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="فيسبوك WebSouq"
                    >
                      <FacebookIcon size={20} />
                    </a>
                  </div>
                  <p className="mobile-menu-note">الجزائر · متاجر إلكترونية احترافية</p>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
