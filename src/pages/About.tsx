import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { ContactBand } from '@/components/ContactBand';
import { services, serviceUrl } from '@/lib/services';

export function About() {
  return <><section className="shell about-hero"><div className="about-mark" aria-hidden="true"><span>LA</span><span>COST</span></div><div className="about-copy"><h1>Practical help,<br />close to home.</h1><p className="lead">LA COST brings together three everyday service needs under one name.</p><p>Whether you need something delivered, a property looked after or help with a pest concern, start by telling us what needs attention. Based in Durban, LA COST works with people and businesses in the area to discuss the right next step.</p><p className="detail-location"><MapPin size={17}/> Durban & surrounding areas</p></div></section><section className="shell section related"><h2>What we do.</h2><div className="related-grid">{services.map(s=><Link key={s.id} to={serviceUrl(s.id)}><s.icon size={25}/><span>{s.title}</span><ArrowUpRight size={21}/></Link>)}</div></section><ContactBand/></>;
}
