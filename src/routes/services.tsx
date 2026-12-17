import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Layers, Plus } from 'lucide-react';
import { services, pageHead } from '@/lib/site-content';
import { ConnectBanner } from '@/components/site-layout';
import { PageIntro } from '@/components/page-intro';
import { serviceIcon } from '@/components/service-icons';

export const Route = createFileRoute('/services')({
  head: () => pageHead('Our Services', 'Eight integrated service areas connecting institutional growth, education, industry and opportunity.'),
  component: Services,
});

function Services() {
  return (
    <main>
      <PageIntro
        eyebrow="OUR SERVICES"
        title={<>Everything institutions need to <em>move forward.</em></>}
        intro="One integrated institutional growth partner. Eight connected service areas. Explore the possibilities, then shape a partnership around your goals."
        icon={Layers}
      />
      <section className="wrap services-list">
        {services.map((s, i) => {
          const Icon = serviceIcon(i);
          return (
            <details key={s.title} open={i === 0}>
              <summary>
                <span className="service-icon"><Icon size={24} strokeWidth={1.4} /></span>
                <div><span className="service-number">0{i + 1}</span><h2>{s.title}</h2><p>{s.text}</p></div>
                <Plus className="details-plus" />
              </summary>
              <div className="service-detail">
                <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link to="/contact" className="text-link">Discuss this service <ArrowUpRight size={17} /></Link>
              </div>
            </details>
          );
        })}
      </section>
      <ConnectBanner />
    </main>
  );
}
