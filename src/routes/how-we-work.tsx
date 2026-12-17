import { createFileRoute } from '@tanstack/react-router';
import { steps, pageHead } from '@/lib/site-content';
import { ConnectBanner } from '@/components/site-layout';
export const Route=createFileRoute('/how-we-work')({head:()=>pageHead('How We Work','From understanding to impact: a structured approach to long-term institutional partnerships.'),component:HowWeWork});
function HowWeWork(){return <main><section className="page-intro wrap"><span className="eyebrow">HOW WE WORK</span><h1>From understanding<br/>to <em>impact.</em></h1><p>A structured approach. A shared vision. A long-term partnership.</p></section><section className="wrap process-list">{steps.map(([title,text],i)=><article key={title}><span>0{i+1}</span><h2>{title}</h2><p>{text}</p></article>)}<h3>We don’t just deliver projects.<br/><em>We build partnerships that evolve.</em></h3></section><ConnectBanner/></main>}
