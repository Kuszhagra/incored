import { Link } from '@tanstack/react-router';
import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ArrowRight, Menu, X } from 'lucide-react';
import logo from '@/assets/incored-logo.png.asset.json';
import { vybora } from '@/lib/site-content';
import { InstagramLink } from './instagram-link';
import { usePointerEffects, useScrollReveal } from './motion';

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/institutions', label: 'For Institutions' },
  { to: '/events', label: 'Events & Initiatives' },
] as const;

const mobileNav = [
  ...nav,
  { to: '/students', label: 'For Students' },
  { to: '/industry', label: 'For Industry' },
  { to: '/academic', label: 'Academic Partners' },
  { to: '/contact', label: 'Contact Us' },
] as const;

export function SiteHeader() {
  const [menu, setMenu] = useState<'closed' | 'open' | 'closing'>('closed');
  const open = menu === 'open';
  const closeMenu = () => setMenu((m) => (m === 'open' ? 'closing' : m));
  // Keep the menu on screen while its closing animation plays, then remove it.
  useEffect(() => {
    if (menu !== 'closing') return;
    const timer = window.setTimeout(() => setMenu('closed'), 320);
    return () => window.clearTimeout(timer);
  }, [menu]);
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useScrollReveal();
  usePointerEffects();
  useEffect(() => {
    setReady(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className="site-header" data-scrolled={scrolled}>
      <span className="scroll-progress" aria-hidden="true" />
      <div className="wrap header-inner">
        <Link to="/" aria-label="incored home" className="brand"><img src={logo.url} alt="incored" width={820} height={422} /></Link>
        <nav className="main-nav" aria-label="Main navigation">
          {nav.map((n) => <Link key={n.to} to={n.to} activeProps={{ className: 'active' }} activeOptions={{ exact: true }}>{n.label}</Link>)}
        </nav>
        <Link to="/contact" className="button outline header-cta">Let’s Connect <ArrowUpRight size={16} /></Link>
        <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => (open ? closeMenu() : setMenu('open'))} data-ready={ready}>{open ? <X /> : <Menu />}</button>
      </div>
      {menu !== 'closed' && (
        <nav className="mobile-nav" aria-label="Mobile navigation" data-closing={menu === 'closing'} inert={menu === 'closing'}>
          {mobileNav.map((n, i) => <Link key={n.to} to={n.to} onClick={closeMenu} style={{ '--i': i } as CSSProperties}>{n.label}</Link>)}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Link to="/" className="brand"><img src={logo.url} alt="incored" width={820} height={422} loading="lazy" /></Link>
          <p>Beyond Admissions.<br />Beyond Boundaries.</p>
          <small>Building Institutions. Connecting Industries.<br />Creating Opportunities.</small>
          <InstagramLink />
        </div>
        <div>
          <h4>EXPLORE</h4>
          <Link to="/about">About Us</Link><Link to="/services">Our Services</Link><Link to="/events">Events & Initiatives</Link><Link to="/how-we-work">How We Work</Link>
        </div>
        <div>
          <h4>OUR ECOSYSTEM</h4>
          <Link to="/institutions">For Institutions</Link><Link to="/students">For Students</Link><Link to="/industry">For Corporates & Industry</Link><Link to="/academic">Academic Partners</Link>
          <a href={vybora.url} target="_blank" rel="noopener noreferrer">Events Partner: {vybora.name}</a>
        </div>
        <div>
          <h4>LET’S BUILD WHAT’S NEXT</h4>
          <p>Better connections.<br />Greater possibilities.</p>
          <Link to="/contact" className="text-link">Partner With Us <ArrowUpRight size={16} /></Link>
        </div>
      </div>
      <div className="wrap footer-bottom"><small>© 2026 incored. All Rights Reserved.</small><small>Education. Industry. Opportunity.</small></div>
    </footer>
  );
}

export function ConnectBanner() {
  return (
    <section className="connect-banner wrap">
      <div><span className="eyebrow">TOGETHER, WE GO FURTHER</span><h2>Let’s move education <em>forward.</em></h2></div>
      <Link to="/contact" className="button cream">Partner With Us <ArrowRight size={18} /></Link>
    </section>
  );
}
