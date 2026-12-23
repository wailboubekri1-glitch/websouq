import type { CSSProperties } from 'react';
import { FileText, MessagesSquare, PenTool, Rocket } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { siteConfig } from '../config/site';
import { SectionIntro } from './SectionIntro';

const iconMap: Record<string, LucideIcon> = {
  messages: MessagesSquare,
  file: FileText,
  pen: PenTool,
  rocket: Rocket,
};

export function Process() {
  const { processSection, process } = siteConfig;

  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="container">
        <SectionIntro
          eyebrow={processSection.eyebrow}
          titleBefore={processSection.titleBefore}
          titleHighlight={processSection.titleHighlight}
          description={processSection.description}
          titleId="process-title"
          align="center"
        />

        <ol className="process-grid">
          {process.map((step, index) => {
            const Icon = iconMap[step.icon] ?? MessagesSquare;

            return (
              <li
                key={step.title}
                className="process-step"
                data-reveal
                style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
              >
                <div className="process-step-head">
                  <span className="process-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <span className="process-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
