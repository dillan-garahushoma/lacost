import { ProcessArt } from './ProcessArt';
import { GlowCard } from '@/components/ui/spotlight-card';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const steps = [
  { art: 'request', title: 'Tell us what needs doing', desc: 'Choose a service and share a few details about the job.' },
  { art: 'confirm', title: 'Get it confirmed', desc: 'Speak with Elias about availability, the scope of work and your quote.' },
  { art: 'arrange', title: 'Make the arrangements', desc: 'Agree on a time and the next steps directly with LA COST.' },
] as const;
export function Process() {
  return <section className="section shell process">
    <div className="section-intro"><h2>Getting help should<br />be this simple.</h2><p>One conversation starts the process. We’ll use your details to understand what you need.</p></div>
    <div className="process-grid">{steps.map((step) => <GlowCard key={step.art} customSize className="process-card"><ProcessArt step={step.art} /><div><h3>{step.title}</h3><p>{step.desc}</p></div></GlowCard>)}</div>
    <Link className="text-link" to="/quote">Start a request <ArrowUpRight size={18} /></Link>
  </section>;
}
