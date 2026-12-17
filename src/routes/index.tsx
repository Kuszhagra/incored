import { createFileRoute, Link } from '@tanstack/react-router';
import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, GraduationCap, BriefcaseBusiness, Handshake, Users } from 'lucide-react';
import campus from '@/assets/incored-campus.webp.asset.json';
import colonnade from '@/assets/incored-colonnade.webp.asset.json';
import { pageHead, vybora } from '@/lib/site-content';
import { ConnectBanner } from '@/components/site-layout';
import { CountUp } from '@/components/motion';

export const Route = createFileRoute('/')({
  head: () => pageHead('Beyond Admissions. Beyond Boundaries.', 'INCored connects educational institutions, students and industry through integrated institutional growth and career development.'),
  component: Home,
});

const pillars = [
  { icon: GraduationCap, title: 'Institutional Growth', text: 'Admissions, student recruitment, branding and institutional marketing.', label: 'Build a stronger institution', to: '/institutions' },
  { icon: BriefcaseBusiness, title: 'Career & Industry Connect', text: 'Corporate relationships, internships, placement enablement and industry exposure.', label: 'Connect with industry', to: '/industry' },
  { icon: Users, title: 'Student Development', text: 'Skills, academic collaborations, events and meaningful career opportunities.', label: 'Create new possibilities', to: '/students' },
] as const;

const audiences = [
  { title: 'Colleges & Universities', text: 'We take care of your admissions, internships, placements, marketing and events.', to: '/institutions' },
  { title: 'Students', text: 'Get access to better opportunities, internships, industry exposure and placements.', to: '/students' },
  { title: 'Corporates & Industry', text: 'Reach our partner colleges for hiring, internships, campus recruitment and brand promotions.', to: '/industry' },
  { title: 'Academic Partners', text: 'Expand learning through collaboration and knowledge exchange.', to: '/academic' },
] as const;

const line = (i: number) => ({ '--i': i }) as CSSProperties;

function Home() {
  return (
    <main>
      <section className="home-hero wrap">
        <div className="hero-copy">
          <span className="eyebrow">YOUR INSTITUTIONAL GROWTH PARTNER</span>
          <h1>
            <span className="line"><span style={line(0)}>Education builds </span></span>
            <span className="line"><span style={line(1)}>knowledge. </span></span>
            <span className="line"><span style={line(2)}><em>We build </em></span></span>
            <span className="line"><span style={line(3)}><em>what’s next.</em></span></span>
          </h1>
          <p>Building institutions. Connecting industries. Creating opportunities — all in one ecosystem.</p>
          <div className="hero-actions">
            <Link to="/services" className="button copper">Explore Our Services <ArrowUpRight size={18} /></Link>
            <Link to="/contact" className="button outline">Partner With Us <ArrowRight size={17} /></Link>
          </div>
          <div className="hero-note"><span className="note-dot" /> Beyond Admissions. Beyond Boundaries.</div>
        </div>
        <div className="hero-art">
          <div className="arch-outline" />
          <div className="hero-photo">
            <img src={campus.url} alt="A contemporary university campus surrounded by landscaped gardens" fetchPriority="high" />
          </div>
          <div className="photo-caption"><span>THE FUTURE IS CONNECTED</span><ArrowUpRight size={20} /></div>
        </div>
      </section>

      <section className="ecosystem-strip wrap">
        <div><GraduationCap /><span><strong>Institutions</strong><small>Built for growth</small></span></div>
        <div><Users /><span><strong>Students</strong><small>Ready for what’s next</small></span></div>
        <div><Handshake /><span><strong>Industry</strong><small>Connected for impact</small></span></div>
        <div className="strip-message"><span>One ecosystem.</span><strong>Multiple possibilities.</strong></div>
      </section>

      <section className="manifesto wrap">
        <span className="eyebrow">A THREE-WAY ECOSYSTEM</span>
        <p className="manifesto-text">
          We provide <em>colleges</em> with companies, <em>companies</em> with colleges and <em>students</em> with opportunities.
        </p>
        <p className="manifesto-note">Not just another consultancy or marketing agency.</p>
        <p className="manifesto-partner">Events &amp; initiatives are delivered with <a href={vybora.url} target="_blank" rel="noopener noreferrer">{vybora.name}</a>.</p>
      </section>

      <section className="what-section wrap">
        <div className="section-heading">
          <div><span className="eyebrow">WHAT WE DO</span><h2>A connected ecosystem.<br /><em>A stronger future.</em></h2></div>
          <p>We work at the intersection of education, industry and opportunity — bringing every part of your growth together.</p>
        </div>
        <div className="pillar-grid">
          {pillars.map((p, i) => (
            <Link to={p.to} className="pillar" key={p.title}>
              <div className="pillar-top"><span>0{i + 1}</span><p.icon size={28} strokeWidth={1.2} /></div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="pillar-bottom"><span>{p.label}</span><ArrowUpRight size={20} /></div>
            </Link>
          ))}
        </div>
        <Link to="/services" className="text-link all-services">Discover all 8 integrated services <ArrowRight size={17} /></Link>
      </section>

      <div className="band-cream">
        <section className="about-section wrap">
          <div className="about-image">
            <img src={colonnade.url} alt="A sunlit sandstone colonnade on a university campus" loading="lazy" width={1152} height={1440} />
          </div>
          <div className="about-copy">
            <span className="eyebrow">THE INCORED APPROACH</span>
            <h2>Colleges focus on education. <em>We build everything around it.</em></h2>
            <p className="lead">More than a service provider. A growth partner.</p>
            <p>By bringing admissions, marketing, industry relationships and student development under one ecosystem, we help institutions focus on what they do best: education.</p>
            <Link to="/about" className="button outline">Get to Know INCored <ArrowUpRight size={17} /></Link>
          </div>
        </section>
      </div>

      <section className="numbers-strip wrap">
        <div><strong><CountUp value={360} suffix="°" /></strong><span className="label">Institutional growth</span></div>
        <div><strong><CountUp value={8} /></strong><span className="label">Integrated service areas</span></div>
        <div><strong><CountUp value={1} /></strong><span className="label">Connected ecosystem</span></div>
        <p>Not isolated services.<br /><em>Connected growth.</em></p>
      </section>

      <section className="wrap audience-section">
        <span className="eyebrow">WHO WE WORK WITH</span>
        <h2>Different ambitions.<br /><em>One shared future.</em></h2>
        <div className="audience-list">
          {audiences.map((a, i) => (
            <Link key={a.title} to={a.to} className="audience-row">
              <span>0{i + 1}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <ArrowUpRight size={24} strokeWidth={1.4} />
            </Link>
          ))}
        </div>
      </section>
      <ConnectBanner />
    </main>
  );
}
