import { Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen, BriefcaseBusiness, CalendarDays, Check, Compass, Globe2, GraduationCap, Landmark, Target, type LucideIcon } from 'lucide-react';
import { pages } from '@/lib/site-content';
import { ConnectBanner } from './site-layout';
import { EventsPartner } from './events-partner';
import { PageIntro } from './page-intro';

const pageIcons: Record<keyof typeof pages, LucideIcon> = {
  about: Compass,
  institutions: Landmark,
  students: GraduationCap,
  industry: BriefcaseBusiness,
  academic: BookOpen,
  events: CalendarDays,
};

export function ContentPage({ kind }: { kind: keyof typeof pages }) {
  const p = pages[kind];
  return (
    <main>
      <PageIntro eyebrow={p.eyebrow} title={p.title} intro={p.intro} icon={pageIcons[kind]}>
        <Link to="/contact" className="button copper">{p.cta}<ArrowRight size={18} /></Link>
      </PageIntro>
      <section className="content-section wrap">
        <div>
          <span className="eyebrow">CONNECTED GROWTH</span>
          <h2>{p.heading}</h2>
          <p>Bringing the right people, platforms and opportunities together.</p>
        </div>
        <div className="item-list">
          {p.items.map((s, i) => (
            <div key={s} className="spot">
              <div className="item-top"><span className="item-number">0{i + 1}</span><span className="item-check"><Check size={15} /></span></div>
              <h3>{s}</h3>
            </div>
          ))}
        </div>
      </section>
      {kind === 'about' && (
        <section className="wrap vision-grid">
          <article className="spot"><Globe2 /><h2>Our vision</h2><p>To build a connected education ecosystem where institutions grow stronger, industries find meaningful academic connections and students gain access to better opportunities.</p></article>
          <article className="spot"><Target /><h2>Our mission</h2><p>To simplify institutional growth by connecting education, marketing, industry and career development through one integrated platform.</p></article>
        </section>
      )}
      {kind === 'institutions' && (
        <section className="wrap partnership-note">
          <span className="eyebrow">OUR PARTNERSHIP MODEL</span>
          <h2>Not disconnected services.<br />A long-term growth partnership.</h2>
          <p>We offer structured annual institutional partnerships tailored to your goals. Choose the level of partnership your institution needs, or individual services and customised solutions based on your requirements.</p>
          <small>Commercial note: Packages are proposed annual professional service fees. GST, advertising budgets, third-party charges, logistics and other agreed execution expenses are additional. Deliverables and timelines are finalised through a mutually agreed scope of work.</small>
        </section>
      )}
      {kind === 'students' && <p className="wrap disclaimer">Opportunity discovery and coordination are subject to partner availability, eligibility and programme-specific requirements.</p>}
      {kind === 'events' && <EventsPartner />}
      <ConnectBanner />
    </main>
  );
}
