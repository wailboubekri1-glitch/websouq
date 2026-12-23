import { useEffect, useState } from 'react';
import type { ChangeEvent, CSSProperties, FormEvent } from 'react';
import { ArrowLeft, Check, CircleCheck, MapPin, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import {
  buildWhatsAppUrl,
  defaultWhatsAppMessage,
  runtimeConfig,
} from '../lib/settings';
import {
  buildLeadMessage,
  emptyLeadForm,
  productCountOptions,
  projectTypeOptions,
  validateLeadForm,
} from '../lib/whatsapp';
import type { LeadFormErrors, LeadFormValues } from '../lib/whatsapp';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

export type RequestPreset = {
  id: number;
  service?: string;
  packageName?: string;
  detail?: string;
};

type ContactProps = {
  preset: RequestPreset | null;
};

type FormStatus = 'idle' | 'success' | 'error';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span className="field-error" id={id} role="alert">
      {message}
    </span>
  );
}

export function Contact({ preset }: ContactProps) {
  const section = siteConfig.contactSection;
  const { services, brand, footer } = siteConfig;

  const [values, setValues] = useState<LeadFormValues>(emptyLeadForm);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    if (!preset) return;

    setValues((previous) => {
      const next = { ...previous };

      if (preset.service) next.service = preset.service;

      if (preset.detail) {
        const current = previous.details.trim();
        next.details = (current ? `${preset.detail}\n${current}` : preset.detail).slice(0, 1000);
      }

      return next;
    });

    if (preset.packageName) setSelectedPackage(preset.packageName);
    setErrors({});
    setStatus('idle');
    setHighlight(true);

    const timer = window.setTimeout(() => setHighlight(false), 1700);
    return () => window.clearTimeout(timer);
  }, [preset]);

  const updateField = (field: keyof LeadFormValues, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));

    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }

    if (status !== 'idle') setStatus('idle');
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const field = event.target.name as keyof LeadFormValues;
    updateField(field, event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Honeypot: bots that fill the hidden field get no action.
    if (values.website.trim().length > 0) return;

    const nextErrors = validateLeadForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error');
      const firstField = (Object.keys(nextErrors) as Array<keyof LeadFormValues>)[0];
      if (firstField) document.getElementById(`lead-${firstField}`)?.focus();
      return;
    }

    const message = buildLeadMessage(values, selectedPackage ?? undefined);
    const url = buildWhatsAppUrl(message);
    const popup = window.open(url, '_blank');

    if (popup) {
      popup.opener = null;
      setStatus('success');
    } else {
      // Fallback when the browser blocks pop-ups.
      window.location.href = url;
    }
  };

  const clearPackage = () => setSelectedPackage(null);

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-shell">
          <span className="contact-glow contact-glow--one" aria-hidden="true" />
          <span className="contact-glow contact-glow--two" aria-hidden="true" />

          <div className="contact-layout">
            <div className="contact-info" data-reveal>
              <span className="eyebrow">{section.eyebrow}</span>
              <h2 id="contact-title" className="section-title">
                {section.titleBefore}{' '}
                <span className="text-gradient">{section.titleHighlight}</span>
              </h2>
              <p className="section-desc">{section.description}</p>

              <ul className="contact-points">
                {section.points.map((point) => (
                  <li key={point}>
                    <span className="contact-point-icon" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="contact-direct">
                <a
                  href={buildWhatsAppUrl(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon size={20} />
                  محادثة مباشرة عبر واتساب
                </a>
              </div>

              <div className="contact-socials">
                <span className="contact-socials-label">أو تابعنا على</span>
                <div className="social-row">
                  <a
                    href={runtimeConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="إنستغرام WebSouq"
                  >
                    <InstagramIcon size={19} />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={runtimeConfig.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="فيسبوك WebSouq"
                  >
                    <FacebookIcon size={19} />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>

              <p className="contact-location">
                <MapPin size={16} aria-hidden="true" />
                {footer.location}
              </p>
            </div>

            <div
              className={`contact-form-card ${highlight ? 'is-highlighted' : ''}`.trim()}
              data-reveal
              style={{ '--reveal-delay': '100ms' } as CSSProperties}
            >
              <div className="contact-form-head">
                <h3>{section.formTitle}</h3>
                <p>{section.formSubtitle}</p>
              </div>

              {selectedPackage ? (
                <div className="selected-package">
                  <span>
                    <Check size={14} aria-hidden="true" />
                    الباقة المطلوبة: <strong dir="ltr">{selectedPackage}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={clearPackage}
                    aria-label={`إزالة باقة ${selectedPackage} من الطلب`}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
              ) : null}

              <form className="lead-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="lead-name">
                      الاسم <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="lead-name"
                      name="name"
                      type="text"
                      className={`field-input ${errors.name ? 'has-error' : ''}`.trim()}
                      placeholder="اسمك الكامل أو اسم مشروعك"
                      value={values.name}
                      onChange={handleChange}
                      autoComplete="name"
                      maxLength={80}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'lead-name-error' : undefined}
                      required
                    />
                    <FieldError id="lead-name-error" message={errors.name} />
                  </div>

                  <div className="field">
                    <label htmlFor="lead-phone">
                      رقم الهاتف <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="lead-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      inputMode="tel"
                      className={`field-input field-input--phone ${errors.phone ? 'has-error' : ''}`.trim()}
                      placeholder="05XXXXXXXX"
                      value={values.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      maxLength={24}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
                      required
                    />
                    <FieldError id="lead-phone-error" message={errors.phone} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="lead-projectType">
                      نوع المشروع <span className="req" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="lead-projectType"
                      name="projectType"
                      className={`field-input field-select ${errors.projectType ? 'has-error' : ''}`.trim()}
                      value={values.projectType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={errors.projectType ? 'lead-projectType-error' : undefined}
                      required
                    >
                      <option value="" disabled>
                        اختر نوع المشروع
                      </option>
                      {projectTypeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <FieldError id="lead-projectType-error" message={errors.projectType} />
                  </div>

                  <div className="field">
                    <label htmlFor="lead-service">
                      نوع الخدمة المطلوبة <span className="req" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="lead-service"
                      name="service"
                      className={`field-input field-select ${errors.service ? 'has-error' : ''}`.trim()}
                      value={values.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'lead-service-error' : undefined}
                      required
                    >
                      <option value="" disabled>
                        اختر الخدمة المطلوبة
                      </option>
                      {services.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="غير متأكد — أحتاج استشارة">غير متأكد — أحتاج استشارة</option>
                    </select>
                    <FieldError id="lead-service-error" message={errors.service} />
                  </div>
                </div>

                <div className="form-row form-row--single">
                  <div className="field">
                    <label htmlFor="lead-productCount">
                      عدد المنتجات التقريبي <span className="req" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="lead-productCount"
                      name="productCount"
                      className={`field-input field-select ${errors.productCount ? 'has-error' : ''}`.trim()}
                      value={values.productCount}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.productCount)}
                      aria-describedby={errors.productCount ? 'lead-productCount-error' : undefined}
                      required
                    >
                      <option value="" disabled>
                        اختر العدد التقريبي للمنتجات
                      </option>
                      {productCountOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <FieldError id="lead-productCount-error" message={errors.productCount} />
                  </div>
                </div>

                <div className="field">
                  <div className="field-label-row">
                    <label htmlFor="lead-details">
                      تفاصيل إضافية <span className="optional">(اختياري)</span>
                    </label>
                    <span className="char-count" aria-hidden="true">
                      {values.details.length} / 1000
                    </span>
                  </div>
                  <textarea
                    id="lead-details"
                    name="details"
                    className={`field-input field-textarea ${errors.details ? 'has-error' : ''}`.trim()}
                    placeholder="أخبرنا عن نشاطك، نوع المنتجات التي تبيعها، وأي ميزات تتمناها في المتجر…"
                    rows={4}
                    value={values.details}
                    onChange={handleChange}
                    maxLength={1000}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'lead-details-error' : undefined}
                  />
                  <FieldError id="lead-details-error" message={errors.details} />
                </div>

                {/* Honeypot field: hidden from users, filled only by bots */}
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="lead-website">الموقع الإلكتروني</label>
                  <input
                    id="lead-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg btn-block form-submit">
                  <WhatsAppIcon size={20} />
                  <span>{section.submitLabel}</span>
                  <ArrowLeft size={19} className="form-submit-arrow" aria-hidden="true" />
                </button>

                <p className="form-note">{section.formNote}</p>

                <div
                  className={`form-status ${status === 'success' ? 'is-success' : ''}`.trim()}
                  role="status"
                  aria-live="polite"
                >
                  {status === 'success' ? (
                    <>
                      <CircleCheck size={18} aria-hidden="true" />
                      <span>تم تجهيز رسالتك في واتساب. أرسلها من المحادثة لإتمام طلبك.</span>
                    </>
                  ) : null}
                </div>
              </form>
            </div>
          </div>

          <div className="contact-signature" aria-hidden="true">
            <span dir="ltr">{brand.slogan}</span>
            <i />
            <span>{brand.tagline}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
