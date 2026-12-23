import { ArrowLeft, ArrowUp, ArrowUpLeft, MapPin } from 'lucide-react';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl, defaultWhatsAppMessage, runtimeConfig } from '../lib/settings';
import { Brand } from './Brand';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

export function Footer() {
  const { brand, nav, footer } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand withSlogan />
            <p>{brand.description}</p>
            <span className="footer-location">
              <MapPin size={15} aria-hidden="true" />
              {footer.location}
            </span>
          </div>

          <nav className="footer-col" aria-label="أقسام الموقع">
            <h3>{footer.sectionsTitle}</h3>
            <ul className="footer-links">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href="#contact">تواصل معنا</a>
              </li>
            </ul>
          </nav>

          <div className="footer-col footer-contact-col">
            <h3>{footer.socialTitle}</h3>
            <ul className="footer-contact-list">
              <li>
                <a
                  href={buildWhatsAppUrl(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تواصل مع WebSouq عبر واتساب"
                >
                  <span className="footer-social-icon footer-social-icon--wa" aria-hidden="true">
                    <WhatsAppIcon size={18} />
                  </span>
                  <span className="footer-social-text">
                    <strong>WhatsApp</strong>
                    <small>تواصل مباشر معنا</small>
                  </span>
                  <ArrowUpLeft size={15} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={runtimeConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="إنستغرام WebSouq"
                >
                  <span className="footer-social-icon" aria-hidden="true">
                    <InstagramIcon size={18} />
                  </span>
                  <span className="footer-social-text">
                    <strong>Instagram</strong>
                    <small>تابع آخر أعمالنا</small>
                  </span>
                  <ArrowUpLeft size={15} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={runtimeConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="فيسبوك WebSouq"
                >
                  <span className="footer-social-icon" aria-hidden="true">
                    <FacebookIcon size={18} />
                  </span>
                  <span className="footer-social-text">
                    <strong>Facebook</strong>
                    <small>تابع أخبارنا</small>
                  </span>
                  <ArrowUpLeft size={15} aria-hidden="true" />
                </a>
              </li>
            </ul>

            <a href="#contact" className="btn btn-secondary btn-sm footer-cta">
              ابدأ مشروعك
              <ArrowLeft size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            <span dir="ltr">© {year} WebSouq.</span> <span>{footer.rights}</span>
          </p>
          <p className="footer-made">{footer.madeWith}</p>
          <a href="#home" className="back-top" aria-label="العودة إلى أعلى الصفحة">
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
