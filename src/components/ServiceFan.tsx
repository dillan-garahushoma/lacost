import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services, serviceUrl } from '@/lib/services';

/** Inspired by the supplied image-fan reference, but three visible, individually actionable service routes. */
export function ServiceFan() {
  return <div id="services" className="service-fan" aria-label="Explore LA COST services">
    {services.map((s, index) => <Link key={s.id} className={'fan-card fan-' + index} to={serviceUrl(s.id)} aria-label={'Explore ' + s.title}>
      <img src={s.image} alt={s.alt} style={{ objectPosition: s.position }} fetchPriority={index === 1 ? 'high' : 'auto'} />
      <div className="fan-shade" />
      <div className="fan-content"><div><s.icon size={23} strokeWidth={1.7} /><h2>{s.title}</h2></div><span className="fan-arrow"><ArrowUpRight size={23} /></span></div>
    </Link>)}
  </div>;
}
