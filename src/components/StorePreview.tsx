import {
  Armchair,
  ArrowLeft,
  Cpu,
  FlaskConical,
  Plus,
  Search,
  Shirt,
  ShoppingBag,
  User,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PortfolioStore, StoreTheme } from '../config/site';
import { assetPath } from '../lib/asset';

const themeIcons: Record<StoreTheme, LucideIcon> = {
  fashion: Shirt,
  perfume: FlaskConical,
  electronics: Cpu,
  home: Armchair,
};

type StorePreviewProps = {
  store: PortfolioStore;
  priority?: boolean;
};

/**
 * معاينة متجر تجريبي مبنية بالكامل بـ HTML/CSS.
 * تُستخدم في معرض الأعمال، في نافذة المعاينة، وفي واجهة القسم الرئيسي.
 */
export function StorePreview({ store, priority = false }: StorePreviewProps) {
  const preview = store.preview;
  const ThemeIcon = themeIcons[store.theme];

  return (
    <div
      className={`shop-preview shop-preview--${store.theme}`}
      dir="rtl"
      role="img"
      aria-label={`معاينة تصميم تجريبي لمتجر ${store.brandAr} في مجال ${store.category}`}
    >
      <div className="shop-ribbon">
        <span>{preview.ribbon}</span>
        <ThemeIcon size={12} aria-hidden="true" />
      </div>

      <div className="shop-nav">
        <div className="shop-brand">
          <strong>{store.brandAr}</strong>
          <span>{store.brandEn}</span>
        </div>
        <div className="shop-links">
          {preview.nav.map((link, index) => (
            <span key={link} className={index === 0 ? 'is-active' : undefined}>
              {link}
            </span>
          ))}
        </div>
        <div className="shop-tools">
          <Search aria-hidden="true" />
          <User aria-hidden="true" />
          <span className="shop-bag">
            <ShoppingBag aria-hidden="true" />
            <i>2</i>
          </span>
        </div>
      </div>

      <div className="shop-hero">
        <div className="shop-copy">
          <span className="shop-eyebrow">{preview.eyebrow}</span>
          <h4>{preview.headline}</h4>
          <p>{preview.subline}</p>
          <div className="shop-actions">
            <span className="shop-btn">
              {preview.cta}
              <ArrowLeft aria-hidden="true" />
            </span>
            <span className="shop-ghost">{preview.ghostCta}</span>
          </div>
        </div>

        <div className="shop-media">
          <div className="shop-media-frame">
            <img
              src={assetPath(preview.heroImage)}
              alt=""
              width={880}
              height={1184}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : 'auto'}
              draggable={false}
              style={{ objectPosition: preview.heroPosition ?? '50% 50%' }}
            />
          </div>
          <span className="shop-badge">{preview.badge}</span>
          <span className="shop-float">
            <i>{preview.floatingLabel}</i>
            <b>{preview.floatingValue}</b>
          </span>
        </div>
      </div>

      <div className="shop-products">
        {preview.products.map((product) => (
          <div className="shop-product" key={product.name}>
            <img
              src={assetPath(product.image)}
              alt=""
              width={880}
              height={1184}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            <div className="shop-product-copy">
              <strong>{product.name}</strong>
              <span className="shop-price">{product.price}</span>
            </div>
            <span className="shop-add" aria-hidden="true">
              <Plus />
            </span>
          </div>
        ))}

        <div className="shop-promo">
          <span>{preview.promoTitle}</span>
          <small>{preview.promoText}</small>
          <ArrowLeft aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
