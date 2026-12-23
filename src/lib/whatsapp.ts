export type LeadFormValues = {
  name: string;
  phone: string;
  projectType: string;
  service: string;
  productCount: string;
  details: string;
  /** حقل مخفي لصيد الرسائل الآلية (Honeypot) */
  website: string;
};

export type LeadFormErrors = Partial<Record<keyof LeadFormValues, string>>;

export const emptyLeadForm: LeadFormValues = {
  name: '',
  phone: '',
  projectType: '',
  service: '',
  productCount: '',
  details: '',
  website: '',
};

export const projectTypeOptions = [
  'متجر إلكتروني جديد',
  'تطوير متجر إلكتروني قائم',
  'إعادة تصميم واجهة متجر',
  'خدمة أخرى / غير متأكد',
];

export const productCountOptions = [
  'أقل من 10 منتجات',
  'من 10 إلى 50 منتجًا',
  'من 51 إلى 150 منتجًا',
  'أكثر من 150 منتجًا',
  'لم أحدد العدد بعد',
];

const cleanPhone = (phone: string) => phone.replace(/[\s\-().]/g, '');

/** يقبل أرقام الهاتف المحمولة الجزائرية: 05/06/07 أو +213 ثم 5/6/7 */
export function isValidAlgerianMobile(phone: string): boolean {
  const value = cleanPhone(phone);
  return /^(?:(?:\+?213|0)(5|6|7)\d{8})$/.test(value) || /^213(5|6|7)\d{8}$/.test(value);
}

export function validateLeadForm(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'يرجى إدخال الاسم الكامل أو اسم المشروع.';
  }

  if (values.phone.trim().length === 0) {
    errors.phone = 'يرجى إدخال رقم الهاتف.';
  } else if (!isValidAlgerianMobile(values.phone)) {
    errors.phone = 'أدخل رقم هاتف محمول جزائريًا صحيحًا، مثل: 0550123456';
  }

  if (!values.projectType) {
    errors.projectType = 'يرجى اختيار نوع المشروع.';
  }

  if (!values.service) {
    errors.service = 'يرجى اختيار الخدمة المطلوبة.';
  }

  if (!values.productCount) {
    errors.productCount = 'يرجى تحديد العدد التقريبي للمنتجات.';
  }

  if (values.details.length > 1000) {
    errors.details = 'التفاصيل طويلة جدًا. الحد الأقصى 1000 حرف.';
  }

  return errors;
}

/**
 * يبني رسالة واتساب النهائية من بيانات النموذج.
 * الرسالة بصيغة عربية منظمة، مع دعم تنسيق واتساب للنص العريض.
 */
export function buildLeadMessage(values: LeadFormValues, packageName?: string): string {
  const lines: string[] = [
    'مرحبًا WebSouq، أريد مناقشة إنشاء متجر إلكتروني.',
    '',
    '*طلب مشروع جديد — WebSouq*',
    '',
    `*الاسم:* ${values.name.trim()}`,
    `*رقم الهاتف:* ${values.phone.trim()}`,
    `*نوع المشروع:* ${values.projectType}`,
    `*الخدمة المطلوبة:* ${values.service}`,
    `*عدد المنتجات التقريبي:* ${values.productCount}`,
  ];

  if (packageName) {
    lines.push(`*الباقة المطلوبة:* ${packageName}`);
  }

  const details = values.details.trim();
  if (details) {
    lines.push('', '*تفاصيل إضافية:*', details);
  }

  return lines.join('\n');
}
