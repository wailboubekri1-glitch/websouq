import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, defaultWhatsAppMessage } from '../lib/settings';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppUrl(defaultWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float ${visible ? 'is-visible' : ''}`.trim()}
      aria-label="تحدث معنا عبر واتساب"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <span className="wa-float-icon" aria-hidden="true">
        <WhatsAppIcon size={25} />
        <span className="wa-ping" />
      </span>
      <span className="wa-float-label">تحدث معنا عبر واتساب</span>
    </a>
  );
}
