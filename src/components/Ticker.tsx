import { Fragment } from 'react';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../config/site';

export function Ticker() {
  const { words, srLabel } = siteConfig.ticker;
  const sequence = Array.from({ length: 4 }).flatMap(() => words);

  return (
    <div className="ticker" aria-label={srLabel}>
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="ticker-group" key={group}>
            {sequence.map((word, index) => (
              <Fragment key={`${group}-${index}`}>
                <span className={`ticker-word ticker-word--${index % 3}`}>{word}</span>
                <Sparkles className="ticker-star" size={30} strokeWidth={1.4} />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
