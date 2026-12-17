import { createFileRoute } from '@tanstack/react-router';
import { Route as RouteIcon } from 'lucide-react';
import { steps, pageHead } from '@/lib/site-content';
import { ConnectBanner } from '@/components/site-layout';
import { PageIntro } from '@/components/page-intro';

export const Route = createFileRoute('/how-we-work')({
  head: () => pageHead('How We Work', 'From understanding to impact: a structured approach to long-term institutional partnerships.'),
  component: HowWeWork,
});

function HowWeWork() {
  return (
    <main>
      <PageIntro
        eyebrow="HOW WE WORK"
        title={<>From understanding<br />to <em>impact.</em></>}
        intro="A structured approach. A shared vision. A long-term partnership."
        icon={RouteIcon}
      />
      <section className="wrap process-list">
        <div className="process-track">
          {steps.map(([title, text], i) => <article key={title}><span>0{i + 1}</span><h2>{title}</h2><p>{text}</p></article>)}
        </div>
        <h3>We don’t just deliver projects.<br /><em>We build partnerships that evolve.</em></h3>
      </section>
      <ConnectBanner />
    </main>
  );
}
