import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { getService, quoteUrl, services, serviceUrl } from '@/lib/services';
import { ContactBand } from '@/components/ContactBand';
import { GlowCard } from '@/components/ui/spotlight-card';
import { NotFound } from './NotFound';

export function ServicePage() {
  const { id } = useParams();
  const service = getService(id);
  if (!service) return <NotFound />;
  return <>
    <section className="shell detail-hero">
      <div className="detail-copy"><Link className="back-link" to="/#services"><ArrowLeft size={17} /> All services</Link><p className="service-label"><service.icon size={21} /> {service.title}</p><h1>{service.headline}</h1><p className="lead">{service.description}</p><Link className="btn btn-primary" to={quoteUrl(service.id)}>Request a quote <ArrowUpRight size={18} /></Link><p className="detail-location"><MapPin size={17} /> Durban & surrounding areas</p></div>
      <div className="detail-photo"><img src={service.image} alt={service.alt} style={{objectPosition: service.position}} /></div>
    </section>
    <section className="shell section"><div className="section-intro"><h2>What can we<br />help with?</h2><p>{service.detail}</p></div><div className="task-grid">{service.tasks.map(task => <GlowCard key={task} customSize className="task-card"><Link to={quoteUrl(service.id, task)}><span>{task}</span><ArrowUpRight size={20} /></Link></GlowCard>)}</div></section>
    <section className="shell section detail-notes"><h2>Before you<br />request a quote.</h2><div>{service.notes.map(note => <p key={note}><Check size={21} />{note}</p>)}</div></section>
    <section className="shell section related"><h2>More from LA COST.</h2><div className="related-grid">{services.filter(s => s.id !== service.id).map(s => <Link key={s.id} to={serviceUrl(s.id)}><s.icon size={25}/><span>{s.title}</span><ArrowUpRight size={22}/></Link>)}</div></section>
    <ContactBand />
  </>;
}
