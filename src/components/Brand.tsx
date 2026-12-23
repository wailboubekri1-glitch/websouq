import { useId } from 'react';

type LogoMarkProps = {
  size?: number;
  className?: string;
};

export function LogoMark({ size = 40, className }: LogoMarkProps) {
  const gradientId = useId().replace(/:/g, '');

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="5" y1="3" x2="35" y2="37" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C17AFF" />
          <stop offset="0.55" stopColor="#9B4DFF" />
          <stop offset="1" stopColor="#6C2BD9" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="12" fill={`url(#${gradientId})`} />
      <path
        d="M10 13.5L14.6 27L20 17.5L25.4 27L30 13.5"
        stroke="#090711"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="10.2" r="1.7" fill="#090711" />
    </svg>
  );
}

type BrandProps = {
  onClick?: () => void;
  withSlogan?: boolean;
  className?: string;
};

export function Brand({ onClick, withSlogan = false, className = '' }: BrandProps) {
  return (
    <a
      href="#home"
      className={`brand ${className}`.trim()}
      aria-label="WebSouq — العودة إلى الرئيسية"
      onClick={onClick}
    >
      <LogoMark />
      <span className="brand-copy">
        <span className="brand-word" dir="ltr">
          WEB<span>SOUQ</span>
        </span>
        {withSlogan ? (
          <span className="brand-slogan" dir="ltr">
            Build. Launch. Grow.
          </span>
        ) : null}
      </span>
    </a>
  );
}
