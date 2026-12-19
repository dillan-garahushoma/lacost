import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services, serviceUrl } from '@/lib/services';
import { homeVisuals } from '@/lib/home-visuals';

/** Three immediately visible service routes; no autoplay, hidden choices or required gestures. */
export function ServiceFan() {
  return <div id="services" className="service-fan" aria-label="Explore LA COST services">
    {services.map((service, index) => {
      const visual = homeVisuals[service.id].fan;
      return <Link key={service.id} className={'fan-card fan-' + index} to={serviceUrl(service.id)} aria-label={'Explore ' + service.title}>
        <img src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} style={{ '--fan-position': visual.position, '--fan-mobile-position': visual.mobilePosition ?? visual.position } as CSSProperties} fetchPriority={index === 1 ? 'high' : 'auto'} />
        <div className="fan-shade" />
        <div className="fan-content"><h2>{service.title}</h2><span className="fan-arrow" aria-hidden="true"><ArrowUpRight size={23} /></span></div>
      </Link>;
    })}
  </div>;
}
