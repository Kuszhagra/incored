import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Building2, Handshake, Globe2, MessageCircle } from 'lucide-react';
import { instagram, pageHead } from '@/lib/site-content';
import { InstagramLink } from '@/components/instagram-link';
import { PageIntro } from '@/components/page-intro';

export const Route = createFileRoute('/contact')({
  head: () => pageHead('Contact Us', 'Connect with incored for institutional partnerships, corporate collaborations, academic partnerships and general enquiries.'),
  component: Contact,
});

const reasons = [
  { icon: Building2, title: 'Institutional Partnerships', text: 'Explore an annual partnership or request a customised institutional proposal.' },
  { icon: Handshake, title: 'Corporate Collaborations', text: 'Connect with campuses, emerging talent and industry exposure initiatives.' },
  { icon: Globe2, title: 'Academic Partnerships', text: 'Collaborate on certifications, training and academic programmes.' },
  { icon: MessageCircle, title: 'General Enquiries', text: 'Ask about student opportunities, services or events.' },
] as const;

function Contact() {
  return (
    <main>
      <PageIntro
        eyebrow="LET’S START A CONVERSATION"
        title={<>Let’s build something that moves education <em>forward.</em></>}
        intro="Whether you’re an institution looking to grow, a company looking to collaborate or a student seeking opportunities, we’d love to connect."
        icon={MessageCircle}
      />
      <section className="wrap contact-section">
        <h2>The right conversation.<br /><em>The beginning of possibility.</em></h2>
        <div className="contact-grid">
          {reasons.map((c) => <article key={c.title} className="spot"><c.icon size={27} /><h3>{c.title}</h3><p>{c.text}</p><ArrowUpRight size={20} /></article>)}
        </div>
        <div className="contact-pending">
          <span className="eyebrow">CONTACT INFORMATION</span>
          <p>Our direct contact details will be available here soon.</p>
          <small>Please check back for our partnership and enquiry email.</small>
          <InstagramLink>Follow {instagram.handle} on Instagram</InstagramLink>
        </div>
      </section>
    </main>
  );
}
