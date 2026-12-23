import type { CSSProperties, PointerEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  Check,
  CircleCheck,
  Info,
  Lock,
  Plus,
  ShoppingBag,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { siteConfig } from '../config/site';
import { assetPath } from '../lib/asset';
import { StorePreview } from './StorePreview';

const TILT_RESET = { rx: '0deg', ry: '0deg' };

export function Hero() {
  const { hero, portfolio } = siteConfig;
  const perfumeStore = portfolio.find((store) => store.id === 'perfume') ?? portfolio[0];
  const preview = perfumeStore.preview;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    event.currentTarget.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--rx', `${(-y * 4).toFixed(2)}deg`);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--ry', TILT_RESET.ry);
    event.currentTarget.style.setProperty('--rx', TILT_RESET.rx);
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-orb hero-orb--one" />
        <span className="hero-orb hero-orb--two" />
        <span className="hero-grid-bg" />
      </div>

      <div className="container hero-inner">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-badge hero-anim" style={{ '--d': '0ms' } as CSSProperties}>
              <span className="hero-badge-dot" aria-hidden="true" />
              <Sparkles size={14} aria-hidden="true" />
              {hero.badge}
            </span>

            <h1 id="hero-title" className="hero-title hero-anim" style={{ '--d': '90ms' } as CSSProperties}>
              <span className="hero-title-line">{hero.titleBefore}</span>{' '}
              <span className="hero-title-line text-gradient">{hero.titleHighlight}</span>
            </h1>

            <p className="hero-subtitle hero-anim" style={{ '--d': '180ms' } as CSSProperties}>
              {hero.subtitle}
            </p>

            <div className="hero-cta hero-anim" style={{ '--d': '260ms' } as CSSProperties}>
              <a href="#contact" className="btn btn-primary btn-lg">
                {hero.primaryCta}
                <ArrowLeft size={19} aria-hidden="true" />
              </a>
              <a href="#services" className="btn btn-secondary btn-lg">
                {hero.secondaryCta}
                <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>

            <ul className="hero-trust hero-anim" style={{ '--d': '340ms' } as CSSProperties}>
              {hero.trust.map((item) => (
                <li key={item}>
                  <span className="trust-check" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="hero-visual hero-anim"
            style={{ '--d': '220ms' } as CSSProperties}
            aria-label="معاينة توضيحية لمتجر إلكتروني على الحاسوب والهاتف"
          >
            <div
              className="hero-stage"
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <span className="stage-glow" aria-hidden="true" />
              <span className="stage-ring stage-ring--one" aria-hidden="true" />
              <span className="stage-ring stage-ring--two" aria-hidden="true" />

              <div className="hero-stage-inner">
                <div className="hero-browser">
                  <div className="browser-bar" aria-hidden="true">
                    <div className="browser-dots">
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="browser-url" dir="ltr">
                      <Lock size={10} aria-hidden="true" />
                      nafha-demo.websouq.dz
                    </div>
                    <span className="browser-tag">نموذج تجريبي</span>
                  </div>
                  <StorePreview store={perfumeStore} priority />
                </div>

                <div className="hero-phone" aria-hidden="true">
                  <div className="hero-phone-screen">
                    <span className="phone-notch" />
                    <div className="hp-top">
                      <span className="hp-brand">نُفحة</span>
                      <span className="hp-bag">
                        <ShoppingBag size={12} />
                        <i>2</i>
                      </span>
                    </div>
                    <div className="hp-img">
                      <img
                        src={assetPath(preview.heroImage)}
                        alt=""
                        width={880}
                        height={1184}
                        loading="eager"
                        decoding="async"
                        draggable={false}
                      />
                      <span className="hp-badge">{preview.badge}</span>
                    </div>
                    <div className="hp-body">
                      <span className="hp-eyebrow">عطر شرقي زهري</span>
                      <strong className="hp-title">عطر ليان</strong>
                      <div className="hp-row">
                        <span className="hp-price">{preview.products[0].price}</span>
                        <span className="hp-size">50 مل</span>
                      </div>
                      <span className="hp-btn">
                        أضف إلى السلة
                        <Plus size={10} />
                      </span>
                    </div>
                    <div className="hp-dots">
                      <i className="is-active" />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>

                <div className="hero-chip hero-chip--order" aria-hidden="true">
                  <span className="hero-chip-icon hero-chip-icon--violet">
                    <ShoppingBag size={16} />
                  </span>
                  <span className="hero-chip-text">
                    <small>طلب جديد</small>
                    <strong>#1048 · متجر نُفحة</strong>
                  </span>
                </div>

                <div className="hero-chip hero-chip--confirm" aria-hidden="true">
                  <span className="hero-chip-icon hero-chip-icon--green">
                    <CircleCheck size={17} />
                  </span>
                  <span className="hero-chip-text">
                    <small>تم تأكيد الطلب</small>
                    <strong>
                      <Wallet size={12} />
                      الدفع عند الاستلام
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <p className="hero-stage-caption">
              <Info size={14} aria-hidden="true" />
              الواجهة أعلاه نموذج تجريبي توضيحي لأسلوب تصميم المتاجر.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
