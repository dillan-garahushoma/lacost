import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { ServiceFan } from '@/components/ServiceFan';
import { ServiceExplorer } from '@/components/ServiceExplorer';
import { Process } from '@/components/Process';
import { HomeClose } from '@/components/HomeClose';
import { LocalCoverage } from '@/components/LocalCoverage';
import { WA_URL } from '@/lib/services';
import '../home.css';

export function Home() {
  return <div className="homepage">
    <section className="hero home-hero">
      <div className="shell hero-center">
        <h1>One less thing<br />to worry about<span className="hero-dot">.</span></h1>
        <p className="hero-desc">Delivery, property maintenance and pest control.<br className="desktop-br" /> Three everyday services, one local point of contact.</p>
        <div className="actions hero-actions"><Link to="/quote" className="btn btn-primary">Request a quote <ArrowUpRight size={18} /></Link><Link to="/#service-explorer" className="btn btn-subtle">Explore services <ArrowDown size={17} /></Link></div>
        <ServiceFan />
        <div className="hero-caption"><span><MapPin size={17} /> Durban & surrounding areas</span><a href={WA_URL} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Speak to Elias <ArrowUpRight size={15} /></a></div>
      </div>
    </section>
    <ServiceExplorer/>
    <Process/>
    <LocalCoverage/>
    <HomeClose/>
  </div>;
}
