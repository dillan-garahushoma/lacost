import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { ServiceFan } from '@/components/ServiceFan';
import { Process } from '@/components/Process';
import { ContactBand } from '@/components/ContactBand';
import { Faq } from '@/components/Faq';
import { WA_URL } from '@/lib/services';

export function Home() {
  return <>
    <section className="hero">
      <div className="shell hero-center">
        <h1>One less thing<br />to worry about<span className="hero-dot">.</span></h1>
        <p className="hero-desc">Delivery, property maintenance and pest control.<br className="desktop-br" /> Three everyday services, one local point of contact.</p>
        <div className="actions hero-actions"><Link to="/quote" className="btn btn-primary">Request a quote <ArrowUpRight size={18} /></Link><Link to="/#services" className="btn btn-subtle">Explore services <ArrowDown size={17} /></Link></div>
        <ServiceFan />
        <div className="hero-caption"><span><MapPin size={17} /> Durban & surrounding areas</span><a href={WA_URL} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Speak to Elias <ArrowUpRight size={15} /></a></div>
      </div>
    </section>
    <section className="section shell proposition">
      <div className="proposition-title"><h2>Life doesn't come<br />with one to-do list.</h2><div className="yellow-line" /></div>
      <div><p className="lead">A parcel to move. A repair that can't wait. A pest problem that needs attention.</p><p>LA COST brings these practical services together, giving households and businesses around Durban one place to start.</p><Link className="text-link" to="/about">Get to know LA COST <ArrowUpRight size={18} /></Link></div>
    </section>
    <Process />
    <section className="coverage-strip"><div className="shell coverage-inner"><MapPin strokeWidth={1.5} size={42} /><div><h2>Local to Durban.</h2><p>Working across Durban and surrounding areas. Tell us your suburb to confirm availability.</p></div><Link className="btn btn-secondary" to="/contact">Contact us <ArrowUpRight size={18} /></Link></div></section>
    <Faq />
    <ContactBand />
  </>;
}
