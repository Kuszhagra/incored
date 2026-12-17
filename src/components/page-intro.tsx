import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

/** The opening of every inner page: headline on the left, a slowly turning emblem on the right. */
export function PageIntro({ eyebrow, title, intro, icon: Icon, children }: { eyebrow: string; title: ReactNode; intro: string; icon: LucideIcon; children?: ReactNode }) {
  return (
    <section className="page-intro wrap">
      <div className="page-intro-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
        {children}
      </div>
      <div className="page-art" aria-hidden="true">
        <span className="ring r1" />
        <span className="ring r2" />
        <span className="ring r3" />
        <span className="page-art-core"><Icon size={36} strokeWidth={1.3} /></span>
      </div>
    </section>
  );
}
