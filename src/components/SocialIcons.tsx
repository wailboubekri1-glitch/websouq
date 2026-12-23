type IconProps = {
  size?: number;
  className?: string;
};

export function WhatsAppIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.5-4.4a8.4 8.4 0 1 1 15.5-4.5Z" />
      <path d="M9.2 8.3c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.5l.6 1.5c.1.2.1.4 0 .6l-.5.6c-.1.2-.2.3 0 .6.4.7 1.5 1.9 2.6 2.4.3.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.2.4.3.4.5 0 .7-.2 1.4-.7 1.9-.5.6-1.3.8-2.1.7-3.6-.4-6.7-3.5-7.1-7.1-.1-.7.2-1.4.7-1.9l.2-.1Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M14.2 8.3h2.4V5.2h-2.6c-2.3 0-3.7 1.4-3.7 3.7v1.7H7.8v3.1h2.5V21h3.3v-7.3h2.6l.5-3.1h-3.1V9.2c0-.6.2-.9.6-.9Z" />
    </svg>
  );
}
