import { useCallback, useEffect, useState } from 'react';
import { siteConfig } from './config/site';
import { Contact } from './components/Contact';
import type { RequestPreset } from './components/Contact';
import { FAQ } from './components/FAQ';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Pricing } from './components/Pricing';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Ticker } from './components/Ticker';
import { WhyUs } from './components/WhyUs';

export default function App() {
  const [requestPreset, setRequestPreset] = useState<RequestPreset | null>(null);

  // Reveal elements softly when they enter the viewport.
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (elements.length === 0) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const scrollToContact = useCallback(() => {
    const target = document.getElementById('contact');
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const handleRequestService = useCallback(
    (service?: string, detail?: string) => {
      setRequestPreset({ id: Date.now(), service, detail });
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleRequestPackage = useCallback(
    (packageName: string) => {
      setRequestPreset({ id: Date.now(), packageName });
      scrollToContact();
    },
    [scrollToContact],
  );

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: siteConfig.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <a className="skip-link" href="#main">
        تجاوز إلى المحتوى الرئيسي
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Ticker />
        <Services onRequestService={handleRequestService} />
        <WhyUs onRequest={() => handleRequestService()} />
        <Portfolio onRequestService={handleRequestService} />
        <Process />
        <Pricing onRequestPackage={handleRequestPackage} />
        <Testimonials />
        <FAQ onRequest={scrollToContact} />
        <Contact preset={requestPreset} />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
