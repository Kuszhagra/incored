import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Users } from 'lucide-react';
import logo from '@/assets/incored-logo.png.asset.json';

const HUB = { x: 50, y: 57 } as const;
const nodes = [
  { id: 'colleges', label: 'Colleges', icon: GraduationCap, x: 50, y: 15, title: 'Colleges get companies', text: 'We take care of admissions, internships, placements, marketing and events.', to: '/institutions' },
  { id: 'companies', label: 'Companies', icon: BriefcaseBusiness, x: 13, y: 79, title: 'Companies get colleges', text: 'Reach our partner colleges for hiring, internships, campus recruitment and brand promotions.', to: '/industry' },
  { id: 'students', label: 'Students', icon: Users, x: 87, y: 79, title: 'Students get opportunities', text: 'Better opportunities, internships, industry exposure and placements.', to: '/students' },
] as const;
type NodeId = (typeof nodes)[number]['id'];
const edges: readonly (readonly [NodeId, NodeId])[] = [['colleges', 'companies'], ['companies', 'students'], ['students', 'colleges']];
const at = (id: NodeId) => nodes.find((n) => n.id === id) ?? nodes[0];

/** The three-way model as a picture: point at or tap a circle to see what that group gets. */
export function EcosystemDiagram() {
  const [activeId, setActiveId] = useState<NodeId>('colleges');
  const active = at(activeId);
  return (
    <div className="eco-diagram">
      <div className="eco-stage">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx={50} cy={55} r={47} />
          {edges.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={at(a).x} y1={at(a).y} x2={at(b).x} y2={at(b).y} className={a === activeId || b === activeId ? 'on' : undefined} />
          ))}
          {nodes.map((n) => (
            <line key={n.id} x1={n.x} y1={n.y} x2={HUB.x} y2={HUB.y} className={n.id === activeId ? 'on spoke' : 'spoke'} />
          ))}
        </svg>
        <div className="eco-hub"><img src={logo.url} alt="incored" width={820} height={422} loading="lazy" /></div>
        {nodes.map((n) => (
          <button
            key={n.id}
            type="button"
            className="eco-node"
            data-node={n.id}
            aria-pressed={n.id === activeId}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            onMouseEnter={() => setActiveId(n.id)}
            onFocus={() => setActiveId(n.id)}
            onClick={() => setActiveId(n.id)}
          >
            <span><n.icon size={26} strokeWidth={1.4} /></span>
            <b>{n.label}</b>
          </button>
        ))}
      </div>
      <div className="eco-caption" key={active.id} aria-live="polite">
        <h3>{active.title}</h3>
        <p>{active.text}</p>
        <Link to={active.to} className="eco-go" aria-label={`More for ${active.label.toLowerCase()}`}><ArrowUpRight size={20} /></Link>
      </div>
    </div>
  );
}
