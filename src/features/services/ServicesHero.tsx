import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { nextServiceTab } from '@/lib/home-services';
import { quoteUrl, services, serviceUrl } from '@/lib/services';
import { serviceOverview } from './overview';

/**
 * Visitor-controlled photography, not an autoplay carousel.
 * One active semantic panel; decorative backgrounds crossfade independently.
 */
export function ServicesHero() {
  const [active, setActive] = useState(0);
  const id = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    // Horizontal tabs: let up/down retain their normal scrolling behaviour.
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') return;
    const next = nextServiceTab(event.key, index, services.length);
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <section className="overview-hero" aria-labelledby={id + '-heading'}>
      <h1 id={id + '-heading'} className="sr-only">LA COST services</h1>
      <div className="overview-hero-media" aria-hidden="true">
        {services.map((service, index) => {
          const content = serviceOverview[service.id];
          return (
            <div key={service.id} className={'overview-hero-frame' + (index === active ? ' is-current' : '')}>
              <img src={content.hero} alt="" width={1800} height={750}
                fetchPriority={index === 0 ? 'high' : 'low'} decoding="async"
                style={{ '--mobile-position': content.mobilePosition } as CSSProperties} />
            </div>
          );
        })}
      </div>
      <div className="overview-hero-scrim" aria-hidden="true" />
      <div className="shell overview-hero-inner">
        <div role="tablist" className="overview-hero-tabs" aria-label="Choose a service" aria-orientation="horizontal">
          {services.map((service, index) => (
            <button key={service.id} type="button"
              role="tab" id={id + '-tab-' + index} aria-selected={active === index}
              aria-controls={id + '-panel-' + index} tabIndex={active === index ? 0 : -1}
              ref={node => { refs.current[index] = node; }}
              onClick={() => setActive(index)} onKeyDown={event => handleKey(event, index)}>
              <service.icon aria-hidden="true" size={24} strokeWidth={1.6}/>
              <span>{service.title}</span>
              {active === index && <ArrowRight aria-hidden="true" className="overview-tab-arrow" size={19}/>}
            </button>
          ))}
        </div>
        {services.map((service, index) => {
          const content = serviceOverview[service.id];
          return (
            <div className="overview-hero-panel" key={service.id} role="tabpanel"
              id={id + '-panel-' + index} aria-labelledby={id + '-tab-' + index}
              hidden={active !== index} tabIndex={active === index ? 0 : -1}>
              <div className="overview-hero-copy">
                <p className="overview-hero-location"><MapPin size={16} strokeWidth={1.7} aria-hidden="true"/> Durban & surrounding areas</p>
                <h2>{content.headline[0]}<br className="overview-title-break"/>{content.headline[1]}</h2>
                <p className="overview-hero-summary">{content.summary}</p>
                <div className="overview-hero-actions">
                  <Link className="btn overview-explore" to={serviceUrl(service.id)}>{content.explore} <ArrowUpRight size={18}/></Link>
                  <Link className="overview-quote-link" to={quoteUrl(service.id)}>Request a quote <ArrowRight size={17}/></Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
