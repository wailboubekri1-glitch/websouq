type SectionIntroProps = {
  eyebrow: string;
  titleBefore: string;
  titleHighlight?: string;
  description?: string;
  align?: 'start' | 'center';
  titleId?: string;
  className?: string;
};

export function SectionIntro({
  eyebrow,
  titleBefore,
  titleHighlight,
  description,
  align = 'start',
  titleId,
  className = '',
}: SectionIntroProps) {
  return (
    <div className={`section-intro section-intro--${align} ${className}`.trim()} data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={titleId} className="section-title">
        {titleBefore}{' '}
        {titleHighlight ? <span className="text-gradient">{titleHighlight}</span> : null}
      </h2>
      {description ? <p className="section-desc">{description}</p> : null}
    </div>
  );
}
