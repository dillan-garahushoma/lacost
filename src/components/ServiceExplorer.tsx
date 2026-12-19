import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { homeVisuals } from '@/lib/home-visuals';
import { quoteUrl, services, serviceUrl } from '@/lib/services';
import { featuredTasks, nextServiceTab } from '@/lib/home-services';

/** Explicit activation prevents pointer-driven content changes and keeps all service routes discoverable. */
export function ServiceExplorer() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = nextServiceTab(event.key, index, services.length);
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return <section className="home-explorer shell" id="service-explorer" aria-labelledby={id+'-heading'}>
    <div className="explorer-rail">
      <h2 id={id+'-heading'}>What needs<br className="explorer-break" /> attention?</h2>
      <div className="explorer-tabs" role="tablist" aria-label="Choose a service" aria-orientation="vertical">
        {services.map((service, index) => <button
          ref={el => { tabs.current[index] = el; }} key={service.id} type="button" id={id+'-tab-'+index}
          role="tab" aria-selected={selected === index} aria-controls={id+'-panel-'+index}
          tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={e => handleKey(e,index)}
          className={'explorer-tab'+(selected === index ? ' is-selected' : '')}>
          <service.icon size={23} strokeWidth={1.65} aria-hidden="true" />
          <span>{service.title}</span>
          <ChevronRight size={19} strokeWidth={1.7} className="explorer-chevron" aria-hidden="true" />
        </button>)}
      </div>
    </div>
    <div className="explorer-panels">
      {services.map((service,index) => {
        const visual = homeVisuals[service.id].feature;
        return <article tabIndex={selected === index ? 0 : -1} role="tabpanel" id={id+'-panel-'+index}
          aria-labelledby={id+'-tab-'+index} hidden={selected !== index} key={service.id}
          className="explorer-panel">
          {selected === index && <>
            <div className="explorer-media">
              <img src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} style={{objectPosition:visual.position}} loading="lazy" decoding="async"/>
            </div>
            <div className="explorer-detail">
              <div className="explorer-copy">
                <h3>{service.headline}</h3>
                <p>{service.description}</p>
                <Link className="text-link" to={serviceUrl(service.id)}>Explore {service.short.toLowerCase()} <ArrowRight size={18}/></Link>
              </div>
              <div className="explorer-jobs">
                <h4>Request help with</h4>
                <ul>{featuredTasks[service.id].map(task =>
                  <li key={task}><Link to={quoteUrl(service.id,task)}>{task}<ArrowUpRight size={15} strokeWidth={1.9}/></Link></li>
                )}</ul>
              </div>
            </div>
          </>}
        </article>;
      })}
    </div>
  </section>;
}
