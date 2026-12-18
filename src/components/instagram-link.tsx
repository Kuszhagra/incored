import type { ReactNode } from 'react';
import { Instagram } from 'lucide-react';
import { instagram } from '@/lib/site-content';

export function InstagramLink({ children = `Follow ${instagram.handle}` }: { children?: ReactNode }) {
  return (
    <a className="social-link" href={instagram.url} target="_blank" rel="noopener noreferrer">
      <Instagram size={17} strokeWidth={1.5} /> {children}
    </a>
  );
}
