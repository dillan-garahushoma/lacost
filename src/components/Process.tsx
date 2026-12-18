import { ProcessArt } from './ProcessArt';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const steps = [
  { art: 'request', title: 'Describe the job', desc: 'Choose a service and share a few details about what needs attention.' },
  { art: 'confirm', title: 'Confirm your quote', desc: 'Speak with Elias about availability, the scope of work and cost.' },
  { art: 'arrange', title: 'Make arrangements', desc: 'Agree on a time and the next steps directly with LA COST.' },
] as const;

/** The continuous route visually links the steps. No individual cards or autoplay. */
export function Process() {
  return <section className="home-process" aria-labelledby="process-title">
    <div className="shell">
      <div className="journey-heading">
        <h2 id="process-title">Getting help<br/>should be simple.</h2>
        <Link className="text-link" to="/quote">Start a request <ArrowUpRight size={18} /></Link>
      </div>
      <ol className="journey-track">
        {steps.map(step => <li key={step.art} className="journey-step">
          <div className="journey-art"><ProcessArt step={step.art}/></div>
          <span className="journey-node" aria-hidden="true"/>
          <div className="journey-copy"><h3>{step.title}</h3><p>{step.desc}</p></div>
        </li>)}
      </ol>
    </div>
  </section>;
}
