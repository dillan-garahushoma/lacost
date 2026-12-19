import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ServicesHero } from '@/features/services/ServicesHero';
import { serviceOverview } from '@/features/services/overview';
import { PHONE, PHONE_URI, quoteUrl, services, serviceUrl, WA_URL } from '@/lib/services';
import '@/features/services/services-overview.css';

export function ServicesPage() {
  return (
    <div className="services-overview">
      <ServicesHero/>
      <section className="shell overview-directory" aria-labelledby="services-directory-title">
        <div className="overview-directory-heading">
          <h2 id="services-directory-title">What can we<br className="overview-desktop-break"/> help you with?</h2>
          <p>Find the job you need help with and go straight to a quote, or explore a service for more information.</p>
        </div>
        <div className="overview-directory-grid">
          {services.map(service => {
            const content = serviceOverview[service.id];
            return (
              <article className="overview-directory-item" key={service.id}>
                <Link className="overview-directory-entry" to={serviceUrl(service.id)} aria-label={'Explore ' + service.title}>
                  <div className="overview-directory-picture">
                    <img src={content.directoryPhoto.src} alt="" width={content.directoryPhoto.width} height={content.directoryPhoto.height}
                      style={{ objectPosition: content.directoryPhoto.position }} loading="lazy" decoding="async"/>
                    <span className="overview-picture-arrow" aria-hidden="true"><ArrowUpRight size={22} strokeWidth={1.75}/></span>
                  </div>
                  <h3>{service.title}</h3>
                </Link>
                <ul className="overview-task-list">
                  {content.tasks.map(task => (
                    <li key={task.task}><Link to={quoteUrl(service.id, task.task)} aria-label={'Request a quote for ' + task.task}>
                      <span>{task.title}</span><ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true"/>
                    </Link></li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
      <section className="overview-contact" aria-labelledby="services-contact-heading">
        <div className="shell overview-contact-inner">
          <div>
            <h2 id="services-contact-heading">More than one<br className="overview-desktop-break"/> thing to sort out?</h2>
            <p>Tell Elias what you need, from one small job to a list of tasks. Discuss the work, availability and a quote directly.</p>
          </div>
          <div className="overview-contact-actions">
            <a href={WA_URL} target="_blank" rel="noreferrer" className="btn overview-contact-whatsapp"><MessageCircle size={20}/> WhatsApp Elias <ArrowUpRight size={18}/></a>
            <Link to={quoteUrl()} className="overview-contact-quote">Request a quote <ArrowRight size={18}/></Link>
            <a href={PHONE_URI} className="overview-contact-phone"><Phone size={17}/> {PHONE}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
