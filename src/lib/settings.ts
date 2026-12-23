import { siteConfig } from '../config/site';

export type RuntimeConfig = {
  whatsappNumber?: string;
  instagramUrl?: string;
  facebookUrl?: string;
};

declare global {
  interface Window {
    WEBSOUQ_CONFIG?: RuntimeConfig;
  }
}

/**
 * يحوّل رقم الهاتف إلى صيغة واتساب الدولية.
 * أمثلة: 0550123456 ← 213550123456 | +213 550 123 456 ← 213550123456
 */
export function normalizeWhatsAppNumber(raw: string | undefined | null): string {
  let digits = String(raw ?? '').replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = `213${digits.slice(1)}`;
  return digits;
}

function readOverride(value: string | undefined, fallback: string): string {
  if (typeof value !== 'string') return fallback.trim();
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback.trim();
}

const runtime = typeof window !== 'undefined' ? window.WEBSOUQ_CONFIG : undefined;

export const runtimeConfig = {
  whatsappNumber: normalizeWhatsAppNumber(
    readOverride(runtime?.whatsappNumber, siteConfig.contact.whatsappNumber),
  ),
  instagramUrl: readOverride(runtime?.instagramUrl, siteConfig.contact.instagramUrl),
  facebookUrl: readOverride(runtime?.facebookUrl, siteConfig.contact.facebookUrl),
};

export const hasWhatsAppNumber = /^\d{9,15}$/.test(runtimeConfig.whatsappNumber);

/**
 * ينشئ رابط واتساب مع نص جاهز.
 * إذا لم يُضف رقم واتساب بعد، يفتح واتساب مع اختيار جهة الاتصال يدويًا.
 */
export function buildWhatsAppUrl(message: string): string {
  const base = hasWhatsAppNumber
    ? `https://wa.me/${runtimeConfig.whatsappNumber}`
    : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsAppMessage =
  'مرحبًا WebSouq، أريد الاستفسار عن تصميم متجر إلكتروني لمشروعي.';
