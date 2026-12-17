import { ArrowUpRight } from 'lucide-react';
import { vybora } from '@/lib/site-content';

export function EventsPartner() {
  return (
    <section className="wrap partner-section">
      <div className="partner-panel">
        <div className="partner-id">
          <span className="eyebrow">EVENTS PARTNER</span>
          <span className="partner-wordmark">{vybora.name}</span>
          <span className="partner-tagline">{vybora.tagline}</span>
        </div>
        <div className="partner-body">
          <p>{vybora.text}</p>
          <a className="button outline" href={vybora.url} target="_blank" rel="noopener noreferrer">
            Visit vybora.in <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
