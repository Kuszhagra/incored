import { createFileRoute, Link } from '@tanstack/react-router';
import type { CSSProperties } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, GraduationCap, BriefcaseBusiness, Users } from 'lucide-react';
import campus from '@/assets/incored-campus.webp.asset.json';
import walkway from '@/assets/incored-campus-walkway.webp.asset.json';
import { marqueeWords, pageHead, services, steps, vybora } from '@/lib/site-content';
import { ConnectBanner } from '@/components/site-layout';
import { CountUp } from '@/components/motion';
import { Marquee } from '@/components/marquee';
import { EcosystemDiagram } from '@/components/ecosystem-diagram';
import { serviceIcon } from '@/components/service-icons';

export const Route = createFileRoute('/')({
  head: () => pageHead('Beyond Admissions. Beyond Boundaries.', 'incored connects educational institutions, students and industry through integrated institutional growth and career development.'),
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
        <div className="hero-art" data-tilt>
          <div className="orbit" aria-hidden="true"><span /><span /></div>
          <div className="arch-outline" />
          <div className="hero-photo">
            <img src={campus.url} alt="A contemporary university campus surrounded by landscaped gardens" fetchPriority="high" width={1536} height={1024} />
          </div>
          <div className="photo-caption"><span>THE FUTURE IS CONNECTED</span><ArrowUpRight size={20} /></div>
          <div className="seal" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs><path id="seal-path" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
              <text><textPath href="#seal-path" textLength="278">BEYOND ADMISSIONS • BEYOND BOUNDARIES •</textPath></text>
            </svg>
            <ArrowDown size={22} strokeWidth={1.4} />
          </div>
        </div>
      </section>

      <Marquee items={marqueeWords} />

      <section className="eco wrap">
        <div className="eco-copy">
          <span className="eyebrow">A THREE-WAY ECOSYSTEM</span>
          <p className="manifesto-text">
            We provide <em>colleges</em> with companies, <em>companies</em> with colleges and <em>students</em> with opportunities.
          </p>
          <p className="manifesto-note">Not just another consultancy or marketing agency.</p>
          <p className="manifesto-partner">Events &amp; initiatives are delivered with <a href={vybora.url} target="_blank" rel="noopener noreferrer">{vybora.name}</a>.</p>
        </div>
        <EcosystemDiagram />
      </section>

      <section className="what-section wrap">
        <div className="section-heading">
          <div><span className="eyebrow">WHAT WE DO</span><h2>A connected ecosystem.<br /><em>A stronger future.</em></h2></div>
          <p>We work at the intersection of education, industry and opportunity — bringing every part of your growth together.</p>
        </div>
        <div className="pillar-grid">
          {pillars.map((p, i) => (
            <Link to={p.to} className="pillar spot" key={p.title}>
              <div className="pillar-top"><span>0{i + 1}</span><p.icon size={28} strokeWidth={1.2} /></div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="pillar-bottom"><span>{p.label}</span><ArrowUpRight size={20} /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="services-showcase wrap">
        <div className="section-heading">
          <div><span className="eyebrow">8 INTEGRATED SERVICES</span><h2>Not isolated services.<br /><em>Connected growth.</em></h2></div>
          <Link to="/services" className="text-link">Discover all 8 integrated services <ArrowRight size={17} /></Link>
        </div>
        <div className="service-rail">
          {services.map((s, i) => {
            const Icon = serviceIcon(i);
            return (
              <Link to="/services" className="service-tile spot" key={s.title}>
                <div className="tile-top"><span className="tile-icon"><Icon size={24} strokeWidth={1.4} /></span><span className="tile-num">0{i + 1}</span></div>
                <h3>{s.title}</h3>
                <span className="tile-go"><ArrowUpRight size={18} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="about-section wrap">
        <div className="about-image">
          <img src={walkway.url} alt="A covered walkway along the same contemporary sandstone university campus" loading="lazy" width={1152} height={1440} />
        </div>
        <div className="about-copy">
          <span className="eyebrow">THE incored APPROACH</span>
          <h2>Colleges focus on education. <em>We build everything around it.</em></h2>
          <p className="lead">More than a service provider. A growth partner.</p>
          <p>By bringing admissions, marketing, industry relationships and student development under one ecosystem, we help institutions focus on what they do best: education.</p>
          <Link to="/about" className="button outline">Get to Know incored <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="numbers-strip wrap">
        <div><strong><CountUp value={360} suffix="°" /></strong><span className="label">Institutional growth</span></div>
        <div><strong><CountUp value={8} /></strong><span className="label">Integrated service areas</span></div>
        <div><strong><CountUp value={1} /></strong><span className="label">Connected ecosystem</span></div>
        <p>One ecosystem.<br /><em>Multiple possibilities.</em></p>
      </section>

      <section className="journey wrap">
        <div className="journey-head">
          <div><span className="eyebrow">HOW WE WORK</span><h2>From understanding <em>to impact.</em></h2></div>
          <Link to="/how-we-work" className="text-link">See how we work <ArrowRight size={17} /></Link>
        </div>
        <ol className="journey-steps">
          {steps.map(([title], i) => <li key={title}><span className="journey-dot">{i + 1}</span><h3>{title}</h3></li>)}
        </ol>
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
