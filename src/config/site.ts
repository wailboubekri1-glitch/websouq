export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
};

export type Feature = {
  icon: string;
  title: string;
  text: string;
};

export type StoreTheme = 'fashion' | 'perfume' | 'electronics' | 'home';

export type PreviewProduct = {
  name: string;
  price: string;
  image: string;
  alt: string;
};

export type StorePreviewInfo = {
  ribbon: string;
  nav: string[];
  eyebrow: string;
  headline: string;
  subline: string;
  cta: string;
  ghostCta: string;
  badge: string;
  heroImage: string;
  heroAlt: string;
  floatingLabel: string;
  floatingValue: string;
  heroPosition?: string;
  products: PreviewProduct[];
  promoTitle: string;
  promoText: string;
};

export type PortfolioStore = {
  id: string;
  demoNo: string;
  theme: StoreTheme;
  category: string;
  brandAr: string;
  brandEn: string;
  title: string;
  description: string;
  tags: string[];
  preview: StorePreviewInfo;
};

export type ProcessStep = {
  icon: string;
  title: string;
  text: string;
};

export type Package = {
  id: string;
  name: string;
  arabicName: string;
  tagline: string;
  /** غيّر هذه العبارة إلى السعر الذي تريده، مثل: "من 35.000 دج" */
  priceLabel: string;
  priceNote: string;
  badge?: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type PortfolioCopy = {
  eyebrow: string;
  titleBefore: string;
  titleHighlight: string;
  description: string;
  disclaimer: string;
  modalNote: string;
  modalCta: string;
  demoBadge: string;
};

export type HeroCopy = {
  badge: string;
  titleBefore: string;
  titleHighlight: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  trust: string[];
};

export type TickerCopy = {
  words: string[];
  srLabel: string;
};

/**
 * إعدادات الموقع الأساسية.
 * معظم النصوص والخدمات والباقات توجد في هذا الملف لتسهيل التعديل.
 * رقم واتساب وروابط التواصل تُعدَّل من public/config.js دون إعادة بناء الموقع.
 */
export const siteConfig = {
  siteUrl: 'https://websouq.dz',
  brand: {
    name: 'WebSouq',
    nameLatin: 'WEBSOUQ',
    slogan: 'Build. Launch. Grow.',
    tagline: 'وكالة متخصصة في تصميم المتاجر الإلكترونية',
    description:
      'WebSouq وكالة جزائرية متخصصة في تصميم وإنشاء المتاجر الإلكترونية لأصحاب المشاريع والتجار. نحوّل مشروعك إلى تجربة تسوق رقمية عصرية تناسب علامتك وعملاءك.',
  },
  contact: {
    whatsappNumber: '0555604073',
    instagramUrl: 'https://www.instagram.com/websouq.dz?dmpr=MW5zMW02a2N2OWNtNA==',
    facebookUrl: 'https://www.facebook.com/share/1AZwmqXp8N/',
  },
  nav: [
    { label: 'الرئيسية', href: '#home' },
    { label: 'خدماتنا', href: '#services' },
    { label: 'لماذا نحن؟', href: '#why' },
    { label: 'أعمالنا', href: '#work' },
    { label: 'كيف نعمل؟', href: '#process' },
    { label: 'الباقات', href: '#pricing' },
    { label: 'الأسئلة', href: '#faq' },
  ] as NavItem[],
  hero: {
    badge: 'وكالة متخصصة في المتاجر الإلكترونية · الجزائر',
    titleBefore: 'مشروعك يستحق',
    titleHighlight: 'متجرًا إلكترونيًا احترافيًا.',
    subtitle:
      'نحوّل مشروعك إلى تجربة تسوق رقمية عصرية، تساعدك على عرض منتجاتك وتنظيم طلباتك وتقديم تجربة أفضل لعملائك.',
    primaryCta: 'أنشئ متجرك الآن',
    secondaryCta: 'اكتشف خدماتنا',
    trust: ['تصميم عصري واحترافي', 'متوافق مع كل الشاشات', 'تواصل مباشر عبر واتساب'],
  } as HeroCopy,
  ticker: {
    words: ['Build.', 'Launch.', 'Grow.'],
    srLabel: 'شعار WebSouq: Build. Launch. Grow.',
  } as TickerCopy,
  servicesSection: {
    eyebrow: 'خدماتنا',
    titleBefore: 'كل ما يحتاجه متجرك،',
    titleHighlight: 'من الفكرة إلى الإطلاق.',
    description:
      'سبع خدمات مترابطة نعتني من خلالها بكل تفصيل في متجرك: من شكل الواجهة وتجربة الاستخدام، إلى المنتجات والطلبات والصفحات الأساسية.',
    cardCta: 'أطلب هذه الخدمة',
  },
  services: [
    {
      id: 'store-design',
      icon: 'store',
      title: 'تصميم المتاجر الإلكترونية',
      description:
        'نصمم متجرك من الصفر بهوية بصرية متكاملة تجعل علامتك تبدو احترافية من أول زيارة، وتعرض منتجاتك بطريقة تليق بها.',
      tags: ['واجهة رئيسية', 'صفحة منتج', 'هوية بصرية متسقة'],
    },
    {
      id: 'ui-ux',
      icon: 'palette',
      title: 'تصميم واجهات المستخدم UI/UX',
      description:
        'نحوّل احتياجات متجرك إلى واجهة واضحة وتجربة مدروسة تجعل التنقل بين الأقسام والمنتجات سهلًا وممتعًا للعميل.',
      tags: ['هيكلة الصفحات', 'مسار تصفح واضح', 'تصميم مخصص'],
    },
    {
      id: 'products',
      icon: 'boxes',
      title: 'إضافة المنتجات وتنظيم التصنيفات',
      description:
        'نرتّب منتجاتك في تصنيفات منطقية، ونضيف الأوصاف والصور بتناسق يساعد العميل على إيجاد ما يبحث عنه بسرعة.',
      tags: ['كتالوج منظم', 'تصنيفات واضحة', 'أوصاف مقنعة'],
    },
    {
      id: 'orders',
      icon: 'clipboard',
      title: 'إعداد نظام استقبال الطلبات',
      description:
        'نجهّز طريقة واضحة لاستقبال الطلبات وتأكيدها بما يناسب أسلوب بيعك، مع خيارات الطلب المتفق عليها مثل الدفع عند الاستلام.',
      tags: ['نموذج طلب', 'تأكيد الطلب', 'خيارات الدفع المتفق عليها'],
    },
    {
      id: 'mobile',
      icon: 'smartphone',
      title: 'تحسين تجربة المستخدم على الهاتف',
      description:
        'نضبط السرعة والخطوط والأزرار وترتيب الأقسام، ليتصفّح عميلك المتجر بسهولة على الهاتف كما على الحاسوب.',
      tags: ['تصميم متجاوب', 'أزرار واضحة', 'تصفح سلس'],
    },
    {
      id: 'pages',
      icon: 'layers',
      title: 'إعداد الصفحات الأساسية للمتجر',
      description:
        'نجهّز الصفحات التي يحتاجها أي متجر: الرئيسية، من نحن، التواصل، وسياسات البيع الأساسية، بنصوص مرتبة وتصميم متناسق.',
      tags: ['من نحن', 'تواصل معنا', 'سياسات المتجر'],
    },
    {
      id: 'support',
      icon: 'lifebuoy',
      title: 'الدعم والإرشاد بعد التسليم وفق الاتفاق',
      description:
        'نبقى معك بعد الإطلاق للإجابة عن أسئلتك وإرشادك في إدارة متجرك، ضمن نطاق الدعم المتفق عليه قبل بدء المشروع.',
      tags: ['إرشاد بعد الإطلاق', 'متابعة الأسئلة', 'نطاق واضح'],
    },
  ] as Service[],
  whySection: {
    eyebrow: 'لماذا WebSouq؟',
    titleBefore: 'لماذا تختار',
    titleHighlight: 'WebSouq؟',
    description:
      'لا نبيعك قالبًا جاهزًا ونكتفي بالانتهاء. نستمع لمشروعك أولًا، ثم نبني متجرًا يشبه علامتك ويلبي طريقة بيعك، بتواصل مباشر وواضح من البداية إلى التسليم.',
    cta: 'تحدث معنا عن مشروعك',
    footnote: 'Build. Launch. Grow.',
  },
  features: [
    {
      icon: 'sparkles',
      title: 'تصميم عصري واحترافي.',
      text: 'هوية بصرية داكنة وأنيقة، تدرجات مدروسة، ومساحات مريحة تعكس مستوى علامتك.',
    },
    {
      icon: 'cursor',
      title: 'تجربة استخدام سهلة.',
      text: 'كل زر وكل خطوة مدروسة ليصل العميل إلى المنتج ويتم الطلب بأقل جهد ممكن.',
    },
    {
      icon: 'smartphone',
      title: 'توافق مع الهواتف.',
      text: 'نبدأ التصميم من الهاتف أولًا، ثم نتأكد أنه يبدو متقنًا على الحاسوب والجهاز اللوحي.',
    },
    {
      icon: 'target',
      title: 'اهتمام بتفاصيل المشروع.',
      text: 'التصنيفات، الصور، النصوص، وترتيب الأقسام… تفاصيل صغيرة نعتني بها لأنها تصنع فرقًا واضحًا.',
    },
    {
      icon: 'message',
      title: 'تواصل مباشر.',
      text: 'تتواصل معنا مباشرة عبر واتساب دون وسطاء أو إجراءات معقدة، من أول سؤال إلى التسليم.',
    },
    {
      icon: 'pin',
      title: 'حلول تناسب احتياجات السوق الجزائري.',
      text: 'نراعي طريقة شراء العميل الجزائري، من عرض المنتج والسعر إلى تأكيد الطلب والدفع عند الاستلام.',
    },
  ] as Feature[],
  portfolioSection: {
    eyebrow: 'معرض الأعمال',
    titleBefore: 'نماذج تجريبية…',
    titleHighlight: 'وأفكار تُلهم متجرك.',
    description:
      'ألقِ نظرة على أربعة نماذج تجريبية أعددناها لعرض أسلوبنا في التصميم وبناء تجربة المتجر. كل نموذج يخص مجالًا مختلفًا ويمكن تكييفه مع هوية مشروعك.',
    disclaimer:
      'جميع الأعمال المعروضة أدناه هي نماذج تجريبية (Demo Projects) صُممت خصيصًا لعرض أسلوب العمل، وليست مشاريع منفذة لعملاء حقيقيين.',
    modalNote: 'هذا العمل نموذج تجريبي لأغراض العرض فقط، وليس مشروعًا منفذًا لعميل حقيقي.',
    modalCta: 'أريد متجرًا بهذا المستوى',
    demoBadge: 'نموذج تجريبي',
  } as PortfolioCopy,
  portfolio: [
    {
      id: 'fashion',
      demoNo: '01',
      theme: 'fashion',
      category: 'ملابس وأزياء',
      brandAr: 'إطلالة',
      brandEn: 'ITLALA',
      title: 'إطلالة — متجر أزياء عصرية',
      description:
        'متجر أزياء بتشكيلة يومية أنيقة؛ واجهة تحريرية دافئة تُبرز الصور والتفاصيل، مع تصنيفات واضحة وتجربة تصفح مريحة من الهاتف.',
      tags: ['تصميم متجر', 'واجهة عربية RTL', 'متجاوب مع الهاتف'],
      preview: {
        ribbon: 'توصيل لكل الولايات · الدفع عند الاستلام',
        nav: ['الجديد', 'ملابس', 'حقائب', 'إكسسوارات'],
        eyebrow: 'تشكيلة الموسم',
        headline: 'أناقة يومية بتفاصيل هادئة.',
        subline: 'قطع مختارة بعناية، من الخزانة إلى مناسباتك اليومية.',
        cta: 'تسوّقي الآن',
        ghostCta: 'اكتشفي الجديد',
        badge: 'تشكيلة الخريف',
        heroImage: '/images/fashion-main.webp',
        heroAlt: 'نموذج تجريبي لمتجر إطلالة: إطلالة أنيقة بسترة كريمية وحقيبة جلدية',
        floatingLabel: 'وصل حديثًا',
        floatingValue: 'طقم الموسم',
        heroPosition: '50% 22%',
        products: [
          {
            name: 'حقيبة جلدية',
            price: '6,500 دج',
            image: '/images/fashion-bag.webp',
            alt: 'حقيبة جلدية بلون جملي من متجر إطلالة التجريبي',
          },
          {
            name: 'طقم رسمي',
            price: '9,200 دج',
            image: '/images/fashion-main.webp',
            alt: 'طقم رسمي أنيق من متجر إطلالة التجريبي',
          },
        ],
        promoTitle: 'إكسسوارات',
        promoText: 'لمسات تُكمل إطلالتك',
      },
    },
    {
      id: 'perfume',
      demoNo: '02',
      theme: 'perfume',
      category: 'عطور ومستحضرات تجميل',
      brandAr: 'نُفحة',
      brandEn: 'NAFHA',
      title: 'نُفحة — متجر عطور ومستحضرات تجميل',
      description:
        'تجربة تسوق فاخرة للعطور ومستحضرات العناية؛ ألوان داكنة ولمسات ذهبية تمنح المنتج مكانه البصري وتدعم قرار الشراء.',
      tags: ['هوية فاخرة', 'عرض المنتجات', 'تجربة شراء واضحة'],
      preview: {
        ribbon: 'عطور شرقية · تغليف هدايا أنيق',
        nav: ['العطور', 'العناية', 'الهدايا', 'عن نُفحة'],
        eyebrow: 'NAFHA · عطور فاخرة',
        headline: 'عطرٌ يبقى أثره.',
        subline: 'تركيبات دافئة بتغليف أنيق، تروي قصتك دون كلمات.',
        cta: 'اكتشفي التشكيلة',
        ghostCta: 'قصة العطر',
        badge: 'إصدار مميز',
        heroImage: '/images/perfume-main.webp',
        heroAlt: 'نموذج تجريبي لمتجر نُفحة: قارورة عطر زجاجية فاخرة على حرير بنفسجي',
        floatingLabel: 'الأكثر طلبًا',
        floatingValue: 'عطر ليان',
        heroPosition: '50% 45%',
        products: [
          {
            name: 'عطر ليان',
            price: '4,900 دج',
            image: '/images/perfume-main.webp',
            alt: 'عطر ليان من متجر نُفحة التجريبي',
          },
          {
            name: 'سيروم التوهج',
            price: '2,800 دج',
            image: '/images/beauty-serum.webp',
            alt: 'سيروم العناية بالبشرة من متجر نُفحة التجريبي',
          },
        ],
        promoTitle: 'مجموعات الهدايا',
        promoText: 'عطور وعناية في تغليف أنيق',
      },
    },
    {
      id: 'electronics',
      demoNo: '03',
      theme: 'electronics',
      category: 'إلكترونيات',
      brandAr: 'تِك زون',
      brandEn: 'TECH ZONE',
      title: 'تِك زون — متجر إلكترونيات',
      description:
        'متجر إلكترونيات بواجهة تقنية داكنة ولمسات نيون؛ بطاقات منتجات واضحة، وأسلوب عرض يُبرز مواصفات كل جهاز ويقود الزائر نحو الطلب.',
      tags: ['واجهة تقنية', 'بطاقات منتجات', 'تصميم متجاوب'],
      preview: {
        ribbon: 'أحدث الأجهزة · توصيل لكل الولايات',
        nav: ['السماعات', 'الساعات', 'الملحقات', 'العروض'],
        eyebrow: 'صوت بلا حدود',
        headline: 'تقنية تسمعك… وتُبهرك.',
        subline: 'سماعات وساعات وأجهزة مختارة لتجربة أذكى في كل يوم.',
        cta: 'تسوّق الأجهزة',
        ghostCta: 'اكتشف نوفا برو',
        badge: 'جديد 2026',
        heroImage: '/images/electronics-headphones.webp',
        heroAlt: 'نموذج تجريبي لمتجر تِك زون: سماعة رأس لاسلكية سوداء بإضاءة بنفسجية',
        floatingLabel: 'الأكثر مشاهدة',
        floatingValue: 'نوفا برو',
        heroPosition: '50% 55%',
        products: [
          {
            name: 'سماعة نوفا برو',
            price: '12,900 دج',
            image: '/images/electronics-headphones.webp',
            alt: 'سماعة نوفا برو من متجر تِك زون التجريبي',
          },
          {
            name: 'ساعة بلس',
            price: '8,500 دج',
            image: '/images/electronics-watch.webp',
            alt: 'ساعة ذكية بيضاء من متجر تِك زون التجريبي',
          },
        ],
        promoTitle: 'ملحقات ذكية',
        promoText: 'اختر ما يناسب جهازك',
      },
    },
    {
      id: 'home',
      demoNo: '04',
      theme: 'home',
      category: 'منتجات منزلية',
      brandAr: 'دار',
      brandEn: 'DAR',
      title: 'دار — متجر منتجات منزلية',
      description:
        'متجر لمنتجات المنزل والديكور بألوان ترابية دافئة؛ يعرض الأثاث والإكسسوارات بأسلوب هادئ يُبرز جمال التفاصيل المنزلية ويمنح الثقة للاختيار.',
      tags: ['ألوان دافئة', 'تصنيفات واضحة', 'تجربة هادئة'],
      preview: {
        ribbon: 'قطع مختارة بعناية · لبيت يشبهك',
        nav: ['الأثاث', 'الإضاءة', 'الديكور', 'الوسائد'],
        eyebrow: 'تشكيلة البيت',
        headline: 'بيتٌ يشبهك، بتفاصيل هادئة.',
        subline: 'قطع دافئة ولمسات مدروسة تمنح مساحتك إحساسًا بالراحة.',
        cta: 'تسوّق للمنزل',
        ghostCta: 'اكتشف التشكيلة',
        badge: 'تشكيلة دافئة',
        heroImage: '/images/home-sofa.webp',
        heroAlt: 'نموذج تجريبي لمتجر دار: أريكة بلون طيني مع وسادة وردية في غرفة دافئة',
        floatingLabel: 'اختيار العملاء',
        floatingValue: 'ركنة الدفء',
        heroPosition: '50% 50%',
        products: [
          {
            name: 'كرسي فاخر',
            price: '14,500 دج',
            image: '/images/home-chair.webp',
            alt: 'كرسي أصفر أنيق من متجر دار التجريبي',
          },
          {
            name: 'طقم وسائد',
            price: '2,900 دج',
            image: '/images/home-cushions.webp',
            alt: 'طقم وسائد منزلية من متجر دار التجريبي',
          },
        ],
        promoTitle: 'ديكور هادئ',
        promoText: 'لمسات دافئة لبيتك',
      },
    },
  ] as PortfolioStore[],
  processSection: {
    eyebrow: 'كيف نعمل؟',
    titleBefore: 'أربع خطوات واضحة،',
    titleHighlight: 'من الفكرة إلى الإطلاق.',
    description:
      'طريقة عمل منظمة تجعلك تعرف ما يحدث في كل مرحلة، وما المطلوب منك، وما ستحصل عليه قبل الانتقال إلى الخطوة التالية.',
  },
  process: [
    {
      icon: 'messages',
      title: 'التواصل وفهم احتياجات العميل',
      text: 'نستمع لفكرة مشروعك ونوع المنتجات وجمهورك والأهداف التي تريد تحقيقها من المتجر.',
    },
    {
      icon: 'file',
      title: 'تحديد تفاصيل المشروع وإرسال عرض السعر',
      text: 'نحوّل احتياجاتك إلى نطاق عمل واضح يحدد الخدمات والمدة والتكلفة، ثم نرسل لك عرض سعر مفصلًا.',
    },
    {
      icon: 'pen',
      title: 'تصميم المتجر وتنفيذه',
      text: 'نصمم الواجهة بهوية تناسب علامتك، ثم نبرمج المتجر ونضيف المنتجات والتصنيفات والصفحات المتفق عليها.',
    },
    {
      icon: 'rocket',
      title: 'الاختبار والتسليم',
      text: 'نراجع الروابط والنماذج وسرعة التصفح على الهاتف والحاسوب، ثم نسلّمك المتجر مع إرشادات الاستخدام.',
    },
  ] as ProcessStep[],
  pricingSection: {
    eyebrow: 'الباقات والأسعار',
    titleBefore: 'باقات مرنة…',
    titleHighlight: 'وسعر يُحدَّد حسب مشروعك.',
    description:
      'اختر نقطة البداية الأقرب لاحتياجك، ثم نضبط التفاصيل معًا. لا نعرض أرقامًا ثابتة لأن كل متجر يختلف في عدد المنتجات والخصائص المطلوبة.',
    note: 'الأسعار قابلة للتعديل وتُحدَّد حسب المشروع. الباقات مرنة، وأي خدمة إضافية تُتفق كتابةً قبل البدء. تكاليف الدومين والاستضافة — إن لم تُذكر في العرض — تكون منفصلة وواضحة.',
  },
  packages: [
    {
      id: 'starter',
      name: 'Starter',
      arabicName: 'انطلاقة مرتبة',
      tagline: 'للمشاريع الناشئة التي تريد حضورًا احترافيًا من البداية.',
      priceLabel: 'اطلب عرض سعر',
      priceNote: 'يُحدَّد حسب نطاق العمل',
      features: [
        'تصميم واجهة متجر احترافية',
        'صفحة رئيسية وصفحات أساسية',
        'عرض المنتجات في تصنيفات منظمة',
        'تجربة متوافقة مع الهاتف',
        'زر طلب أو تواصل مباشر مع العميل',
      ],
      cta: 'اطلب عرض سعر',
    },
    {
      id: 'growth',
      name: 'Growth',
      arabicName: 'تجربة متوازنة',
      tagline: 'للمتاجر التي تريد تجربة تسوق أوضح وأكثر تكاملًا.',
      priceLabel: 'اطلب عرض سعر',
      priceNote: 'يُحدَّد حسب نطاق العمل',
      badge: 'الخيار المتوازن',
      featured: true,
      features: [
        'كل ما في باقة Starter',
        'إضافة المنتجات وتنظيم التصنيفات',
        'إعداد نظام استقبال الطلبات',
        'تحسين مسار التصفح والطلب على الهاتف',
        'صفحات أساسية إضافية (من نحن، سياسة الطلب…)',
      ],
      cta: 'اطلب عرض سعر',
    },
    {
      id: 'premium',
      name: 'Premium',
      arabicName: 'تجربة متكاملة',
      tagline: 'للعلامات التي تريد تجربة متكاملة وتفاصيل أعمق.',
      priceLabel: 'اطلب عرض سعر',
      priceNote: 'يُحدَّد حسب نطاق العمل',
      features: [
        'كل ما في باقة Growth',
        'تصميم UI/UX مخصص لتفاصيل علامتك',
        'تنظيم كتالوج أوسع من المنتجات',
        'إعداد خيارات الطلب المتفق عليها (مثل الدفع عند الاستلام)',
        'مراجعة تجربة المستخدم على مختلف الأجهزة',
        'دعم وإرشاد بعد التسليم وفق الاتفاق',
      ],
      cta: 'اطلب عرض سعر',
    },
  ] as Package[],
  testimonialsSection: {
    eyebrow: 'آراء العملاء',
    titleBefore: 'ثقة تُبنى بالعمل،',
    titleHighlight: 'لا بالوعود.',
    description:
      'نفضّل أن يتحدث عملاؤنا عنّا بعد كل مشروع. لذلك نترك هذه المساحة فارغة عمدًا حتى ننفّذ مشاريعنا الأولى وننشر آراء حقيقية.',
    emptyMessage: 'آراء عملائنا ستُضاف هنا بعد تنفيذ المشاريع.',
    emptyNote: 'هذه المساحة مخصصة لتجارب العملاء الحقيقية فقط.',
    status: 'قريبًا',
  },
  faqSection: {
    eyebrow: 'الأسئلة الشائعة',
    titleBefore: 'أسئلة تدور في بالك؟',
    titleHighlight: 'إليك الإجابات.',
    description:
      'جمعنا لك إجابات مباشرة عن أكثر ما يسألنا عنه أصحاب المشاريع قبل البدء. وإن لم تجد سؤالك، راسلنا عبر النموذج وسنجيبك بوضوح.',
    cta: 'اسألنا عن مشروعك',
  },
  faqs: [
    {
      question: 'كيف أطلب إنشاء متجر إلكتروني؟',
      answer:
        'املأ نموذج التواصل في هذه الصفحة واضغط على زر «أرسل طلبك عبر WhatsApp». ستُفتح لك محادثة برسالة جاهزة تحتوي على بياناتك. نناقش معك النشاط والمنتجات والاحتياجات، ثم نرسل لك عرض سعر واضحًا قبل البدء.',
    },
    {
      question: 'كم يستغرق تصميم المتجر؟',
      answer:
        'المدة تختلف حسب حجم المشروع وعدد المنتجات والخصائص المطلوبة. بعد أن نفهم احتياجاتك ونحدد نطاق العمل، نعطيك جدولًا زمنيًا واقعيًا ومكتوبًا. لا نحدد مدة ثابتة للجميع لأن كل متجر يختلف عن الآخر.',
    },
    {
      question: 'هل يعمل المتجر على الهاتف؟',
      answer:
        'نعم. نصمم المتجر ليكون متوافقًا مع الهاتف أولًا، ثم نختبره على أحجام شاشات مختلفة للتأكد من أن النصوص والأزرار والصور تظهر بشكل مريح وسهل الاستخدام.',
    },
    {
      question: 'هل يمكن إضافة الدفع عند الاستلام؟',
      answer:
        'نعم، يمكن إعداد استقبال الطلبات مع خيار الدفع عند الاستلام وفق طبيعة نشاطك والحل التقني المختار للمتجر. نتفق على طريقة عمل الطلبات وتأكيدها قبل التنفيذ، وإن احتاج المتجر إلى خدمة توصيل أو دفع خارجية نوضح ذلك في عرض السعر.',
    },
    {
      question: 'هل أحتاج إلى دومين واستضافة؟',
      answer:
        'نعم، يحتاج المتجر إلى دومين (اسم الموقع) واستضافة أو منصة مناسبة لعرضه على الإنترنت. نساعدك في اختيار الخيار المناسب لمشروعك وإعداده، وتُوضَّح تكلفة الدومين والاستضافة بشكل منفصل إن لم تكن مشمولة في العرض.',
    },
    {
      question: 'هل يمكنني إدارة منتجاتي بنفسي؟',
      answer:
        'نعم، نسلمك المتجر مع إرشادات مبسطة لإدارة المنتجات والطلبات وتحديث المحتوى. وإذا رغبت في تدريب إضافي أو دعم مستمر بعد التسليم، يمكن ترتيب ذلك ضمن الاتفاق.',
    },
    {
      question: 'كيف يتم تحديد سعر المشروع؟',
      answer:
        'يُحدَّد السعر حسب الخدمات المطلوبة، وعدد المنتجات، ومدى تخصيص التصميم، والخصائص الإضافية، وأي تكاملات يحتاجها المتجر. نرسل لك عرض سعر مفصلًا يوضح ما هو مشمول وما هو غير مشمول، ولا تبدأ أي تكلفة قبل موافقتك.',
    },
  ] as FaqItem[],
  contactSection: {
    eyebrow: 'تواصل معنا',
    titleBefore: 'جاهز تبدأ متجرك؟',
    titleHighlight: 'خلّينا نتكلم.',
    description:
      'أخبرنا بفكرة مشروعك عبر النموذج، وسنجهّز لك رسالة واتساب منظمة تحتوي على كل التفاصيل. نناقش احتياجاتك أولًا، ثم نرسل لك عرض سعر واضحًا قبل أي التزام.',
    points: [
      'رسالة واتساب جاهزة تُرسلها بضغطة واحدة',
      'نقاش واضح لاحتياجات مشروعك قبل السعر',
      'عرض سعر مفصل دون التزام مسبق',
    ],
    formTitle: 'أخبرنا عن مشروعك',
    formSubtitle: 'املأ الحقول التالية، ثم أرسل الطلب عبر واتساب.',
    submitLabel: 'أرسل طلبك عبر WhatsApp',
    formNote: 'بالضغط على الزر ستُفتح محادثة واتساب برسالة جاهزة تحتوي على بياناتك. لا نطلب أي معلومات حساسة.',
  },
  footer: {
    sectionsTitle: 'أقسام الموقع',
    socialTitle: 'تابعنا وتواصل معنا',
    rights: 'جميع الحقوق محفوظة.',
    madeWith: 'صُمم بعناية لعلامات تطمح للنمو.',
    location: 'الجزائر · نعمل مع عملاء من كل الولايات',
  },
};

export type SiteConfig = typeof siteConfig;
