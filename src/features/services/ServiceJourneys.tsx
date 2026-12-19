import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, MapPin, MessageCircle, Package, Plus, FileText } from 'lucide-react';
import { quoteUrl, services, serviceUrl, WA_URL, type ServiceId } from '@/lib/services';
import { nextServiceTab } from '@/lib/home-services';
import { deliveryOptions, maintenanceOptions, pestOptions } from './content';
import { validSuburb } from './route-request';

type Question = readonly [string, string];

function ServiceBreadcrumb({ service }: { service: ServiceId }) {
  const current = services.find(s => s.id === service);
  return <nav className="service-breadcrumb" aria-label="Breadcrumb">
    <Link to="/#service-explorer"><ArrowLeft size={16}/> All services</Link><span aria-hidden="true">/</span><span aria-current="page">{current?.title}</span>
  </nav>;
}

function LocationLabel() {
  return <p className="service-location"><MapPin size={17} strokeWidth={1.8}/> Durban & surrounding areas</p>;
}

function ServiceActions({ service, anchor, label }: { service: ServiceId; anchor: string; label: string }) {
  return <div className="actions service-actions">
    <Link className="btn btn-primary" to={quoteUrl(service)}>Request a quote <ArrowUpRight size={18}/></Link>
    <a className="service-anchor" href={'#'+anchor}>{label} <ArrowDown size={17}/></a>
  </div>;
}

function ServiceClosing({ service, questions, heading }: { service: ServiceId; questions: readonly Question[]; heading: string }) {
  return <>
    <section className="shell service-faq" aria-labelledby={service+'-faq'}>
      <div><h2 id={service+'-faq'}>Good to know.</h2><p>Need something clarified? <Link className="text-link" to="/contact">Speak to Elias.</Link></p></div>
      <div className="faq-list">
        {questions.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={19}/></summary><p>{answer}</p></details>)}
      </div>
    </section>
    <section className="service-conversion" aria-labelledby={service+'-close'}>
      <div className="shell service-conversion-inner">
        <div><h2 id={service+'-close'}>{heading}</h2><p>Share the details. Confirm the scope, price and availability directly with LA COST.</p></div>
        <div className="actions"><Link className="btn btn-primary" to={quoteUrl(service)}>Request a quote <ArrowUpRight size={18}/></Link><a className="btn service-whatsapp" href={WA_URL} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp Elias</a></div>
      </div>
    </section>
    <section className="shell service-related" aria-labelledby={service+'-related'}>
      <h2 id={service+'-related'}>More ways we can help.</h2>
      <div>{services.filter(s=>s.id!==service).map(s=><Link key={s.id} to={serviceUrl(s.id)}><s.icon size={25} strokeWidth={1.6}/><span>{s.title}</span><ArrowUpRight size={20}/></Link>)}</div>
    </section>
  </>;
}

const deliveryQuestions = [
  ['Which areas do you deliver to?', 'LA COST serves Durban and surrounding areas. Share both collection and destination suburbs so Elias can confirm your route.'],
  ['Can I send larger or heavy items?', 'Small to medium loads are part of the service offering. Tell us the approximate size and weight so suitable capacity can be confirmed.'],
  ['How is the price and timing agreed?', 'Request a quote with your route, item details and preferred date. Elias will discuss the cost, timing and availability before you arrange the delivery.'],
] as const;

const maintenanceQuestions = [
  ['Can I request several jobs at once?', 'Start with the task that best describes your request, and include the other jobs in the details. You can also discuss a list of work directly with Elias.'],
  ['Should I supply the materials?', 'Mention whether you already have suitable materials. Confirm what is needed and who will provide it when you discuss the scope and quote.'],
  ['Do you handle plumbing or electrical work?', 'You can enquire about minor issues. The exact scope and any suitably authorised provider must be confirmed before regulated work is undertaken.'],
] as const;

const pestQuestions = [
  ['What if I am not sure which pest is present?', 'Choose “Not sure / other” and describe what you have noticed. You can share a photo directly with Elias if it helps clarify your concern.'],
  ['What should I tell you before arranging a visit?', 'Mention the affected areas, how long it has been happening, and whether there are children, pets or other specific concerns at the property.'],
  ['How is the treatment confirmed?', 'Discuss the concern, suitable assessment, operator credentials, proposed treatment and any precautions before booking. A quote enquiry does not confirm a treatment or appointment.'],
] as const;

function DeliveryRequest() {
  const navigate = useNavigate();
  const id = useId();
  const [task, setTask] = useState< typeof deliveryOptions[number]['task'] >('Packages and parcels');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [errors, setErrors] = useState<{ pickup?: string; destination?: string }>({});
  const pickupRef = useRef<HTMLInputElement>(null);
  const destinationRef = useRef<HTMLInputElement>(null);
  const chosen = deliveryOptions.find(option => option.task === task) ?? deliveryOptions[0];

  function continueQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};
    if (!validSuburb(pickup)) next.pickup = 'Enter a collection suburb (2–100 characters).';
    if (!validSuburb(destination)) next.destination = 'Enter a destination suburb (2–100 characters).';
    setErrors(next);
    if (next.pickup) { pickupRef.current?.focus(); return; }
    if (next.destination) { destinationRef.current?.focus(); return; }
    navigate(quoteUrl('delivery', task), { state: { pickup: pickup.trim(), destination: destination.trim() } });
  }

  return <section className="shell delivery-request" id="delivery-request" aria-labelledby={id+'-title'}>
    <div className="service-section-heading"><h2 id={id+'-title'}>Where are we<br className="desktop-br"/> headed?</h2><p>Start with what needs moving and your two suburbs. We’ll carry these details into your quotation request.</p></div>
    <form className="delivery-route-form" noValidate onSubmit={continueQuote}>
      <fieldset className="delivery-options">
        <legend>What are you sending?</legend>
        <div className="option-row">
          {deliveryOptions.map(option => <label key={option.task} className={'service-choice'+(task===option.task?' selected':'')}>
            <input type="radio" name={id+'-delivery'} checked={task===option.task} value={option.task} onChange={()=>setTask(option.task)}/>
            <span>{option.title}</span>{task===option.task?<Check size={17}/>:<span className="choice-ring" aria-hidden="true"/>}
          </label>)}
        </div>
        <p className="choice-description" aria-live="polite">{chosen.description} {chosen.prompt}</p>
      </fieldset>
      <div className="route-entry">
        <div className="route-inputs">
          <div className="route-symbols" aria-hidden="true"><span/><i/><MapPin size={19} strokeWidth={2}/></div>
          <div className="route-field"><label htmlFor={id+'-pickup'}>Collection suburb</label><input ref={pickupRef} id={id+'-pickup'} value={pickup} maxLength={100} placeholder="e.g. Pinetown" autoComplete="off" aria-invalid={!!errors.pickup} aria-describedby={errors.pickup?id+'-pickup-error':undefined} onChange={e=>{setPickup(e.target.value);setErrors(previous=>({...previous,pickup:undefined}));}}/>{errors.pickup&&<span className="field-error" id={id+'-pickup-error'} role="alert">{errors.pickup}</span>}</div>
          <button type="button" className="route-swap" aria-label="Swap collection and destination suburbs" onClick={()=>{setPickup(destination);setDestination(pickup);setErrors({});}}><ArrowRight size={17}/><ArrowLeft size={17}/></button>
          <div className="route-field"><label htmlFor={id+'-destination'}>Destination suburb</label><input ref={destinationRef} id={id+'-destination'} value={destination} maxLength={100} placeholder="e.g. Durban Central" autoComplete="off" aria-invalid={!!errors.destination} aria-describedby={errors.destination?id+'-destination-error':undefined} onChange={e=>{setDestination(e.target.value);setErrors(previous=>({...previous,destination:undefined}));}}/>{errors.destination&&<span className="field-error" id={id+'-destination-error'} role="alert">{errors.destination}</span>}</div>
        </div>
        <button className="btn btn-primary" type="submit">Continue to quote <ArrowRight size={18}/></button>
      </div>
      <p className="service-form-note">Availability and pricing are confirmed directly, not calculated here.</p>
    </form>
  </section>;
}

export function DeliveryJourney() {
  return <div className="service-story delivery-story">
    <section className="shell delivery-opening" aria-labelledby="delivery-title">
      <ServiceBreadcrumb service="delivery"/>
      <div className="delivery-title-row">
        <div><LocationLabel/><h1 id="delivery-title">From pickup<br/>to drop-off<span className="yellow-stop">.</span></h1></div>
        <div className="delivery-intro"><p className="lead">Local delivery for parcels, documents and small-to-medium loads. Tell us what needs moving, and where it needs to go.</p><ServiceActions service="delivery" anchor="delivery-request" label="Plan your delivery"/></div>
      </div>
      <figure className="service-photo delivery-photo"><img src="/media/services/delivery-hero.webp" alt="Hands placing a cardboard parcel into a delivery van on a sunny residential street" width={1600} height={682} fetchPriority="high"/></figure>
    </section>
    <DeliveryRequest/>
    <section className="delivery-prep" aria-labelledby="delivery-prep-title"><div className="shell service-prep">
      <h2 id="delivery-prep-title">Ready for collection.</h2><div className="prep-items">
        <div><Package size={25} strokeWidth={1.5}/><h3>Item details</h3><p>Number of items, size, approximate weight and any handling needs.</p></div>
        <div><MapPin size={25} strokeWidth={1.5}/><h3>Collection & destination</h3><p>Both suburbs, along with any access or loading considerations.</p></div>
        <div><FileText size={25} strokeWidth={1.5}/><h3>Timing & arrangements</h3><p>Your preferred date and any instructions to discuss before collection.</p></div>
      </div>
    </div></section>
    <ServiceClosing service="delivery" questions={deliveryQuestions} heading="Let's get it moving."/>
  </div>;
}

function MaintenanceExplorer() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const refs = useRef<Array<HTMLButtonElement|null>>([]);
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = nextServiceTab(event.key, index, maintenanceOptions.length);
    if (next === null) return;
    event.preventDefault(); setSelected(next); refs.current[next]?.focus();
  }
  return <section className="shell maintenance-explorer" id="maintenance-tasks" aria-labelledby={id+'-title'}>
    <div className="service-section-heading"><h2 id={id+'-title'}>What needs<br className="desktop-br"/> fixing?</h2><p>Choose the task closest to your job. If there’s a whole list, mention the other work in your enquiry.</p></div>
    <div className="maintenance-explorer-body">
      <div className="maintenance-tabs" role="tablist" aria-orientation="vertical" aria-label="Maintenance tasks">
        {maintenanceOptions.map((item,index)=><button type="button" key={item.task} ref={el=>{refs.current[index]=el;}} role="tab" id={id+'-tab-'+index} aria-controls={id+'-panel-'+index} aria-selected={selected===index} tabIndex={selected===index?0:-1} onClick={()=>setSelected(index)} onKeyDown={event=>onKey(event,index)}><span>{item.title}</span><ChevronRight size={20}/></button>)}
      </div>
      {maintenanceOptions.map((item,index)=><article role="tabpanel" key={item.task} id={id+'-panel-'+index} aria-labelledby={id+'-tab-'+index} hidden={selected!==index} tabIndex={selected===index?0:-1} className="maintenance-panel">
        <div className="maintenance-panel-top"><h3>{item.title}<span className="yellow-stop">.</span></h3><p>{item.description}</p></div>
        <div className="maintenance-prompt"><h4>What to share</h4><p>{item.prompt}</p></div>
        <Link className="btn btn-primary" to={quoteUrl('property-maintenance',item.task)}>Request a quote <ArrowUpRight size={18}/></Link>
      </article>)}
    </div>
  </section>;
}

export function MaintenanceJourney() {
  return <div className="service-story maintenance-story">
    <section className="shell maintenance-opening" aria-labelledby="maintenance-title">
      <div className="maintenance-opening-copy"><ServiceBreadcrumb service="property-maintenance"/><LocationLabel/><h1 id="maintenance-title">Care for the<br className="desktop-br"/> place you<br className="desktop-br"/> call home<span className="yellow-stop">.</span></h1><p className="lead">From minor repairs to painting, outdoor upkeep and property maintenance. Practical help for the jobs that keep your space working.</p><ServiceActions service="property-maintenance" anchor="maintenance-tasks" label="Explore tasks"/></div>
      <figure className="service-photo maintenance-photo"><img src="/media/services/maintenance-hero.webp" alt="Hands adjusting a hinge on a charcoal-painted door beside a yellow tool case" width={950} height={1187} fetchPriority="high"/></figure>
    </section>
    <MaintenanceExplorer/>
    <section className="maintenance-scope" aria-labelledby="maintenance-scope-title"><div className="shell maintenance-scope-inner">
      <h2 id="maintenance-scope-title">The details make<br className="desktop-br"/> the difference.</h2>
      <div><p>Whether it’s a small repair or several jobs, discuss the work before arrangements are made.</p><ul><li><Check size={20}/> Describe the issue and approximate size of the job.</li><li><Check size={20}/> Share useful photos directly on WhatsApp.</li><li><Check size={20}/> Confirm materials, required expertise and quote.</li></ul></div>
    </div></section>
    <ServiceClosing service="property-maintenance" questions={maintenanceQuestions} heading="Let's get it fixed."/>
  </div>;
}

function PestSelector() {
  const [selected, setSelected] = useState<typeof pestOptions[number]['task']>('Ants');
  const id = useId();
  const chosen = pestOptions.find(item=>item.task===selected) ?? pestOptions[0];
  return <section className="pest-concerns" id="pest-concerns" aria-labelledby={id+'-title'}><div className="shell">
    <div className="service-section-heading"><h2 id={id+'-title'}>What have<br className="desktop-br"/> you noticed?</h2><p>Start with a concern, not a diagnosis. Select the closest match or tell us if you’re unsure.</p></div>
    <div className="pest-selector-body">
      <fieldset className="pest-choices"><legend>Choose a pest concern</legend><div className="pest-choice-grid">{pestOptions.map(option=><label className={'pest-choice'+(selected===option.task?' selected':'')} key={option.task}><input type="radio" name={id+'-pest'} value={option.task} checked={selected===option.task} onChange={()=>setSelected(option.task)}/><span>{option.title}</span>{selected===option.task?<Check size={18}/>:<span className="choice-ring" aria-hidden="true"/>}</label>)}</div></fieldset>
      <div className="pest-detail"><h3>{chosen.title}</h3><p aria-live="polite">{chosen.description}</p><div className="pest-prompt"><h4>Help us understand</h4><p>{chosen.prompt}</p></div><Link className="btn btn-primary" to={quoteUrl('pest-control',chosen.task)}>Enquire about this concern <ArrowUpRight size={18}/></Link></div>
    </div>
  </div></section>;
}

export function PestJourney() {
  return <div className="service-story pest-story">
    <section className="shell pest-opening" aria-labelledby="pest-title">
      <ServiceBreadcrumb service="pest-control"/>
      <div className="pest-opening-grid">
        <div className="pest-opening-copy"><LocationLabel/><h1 id="pest-title">Feel at ease<br className="desktop-br"/> in your space<span className="yellow-stop">.</span></h1><p className="lead">Enquire about help with ants, cockroaches, rodents, termites, mosquitoes and other common pest concerns.</p><ServiceActions service="pest-control" anchor="pest-concerns" label="Choose a concern"/></div>
        <figure className="service-photo pest-photo"><img src="/media/services/pest-hero.webp" alt="Sunlit warm-white kitchen overlooking leafy suburban hills" width={1600} height={800} fetchPriority="high"/></figure>
      </div>
    </section>
    <PestSelector/>
    <section className="shell pest-visit" aria-labelledby="pest-visit-title"><div><h2 id="pest-visit-title">Start with the right information.</h2><p>Confirm appropriate assessment, operator credentials, treatment scope and precautions before a visit is arranged.</p></div><ol><li><strong>Where?</strong><span>Which rooms or outdoor areas are affected.</span></li><li><strong>When?</strong><span>How long the issue has been happening and what you have noticed.</span></li><li><strong>Anything else?</strong><span>Mention children, pets and any specific concerns at the property.</span></li></ol></section>
    <ServiceClosing service="pest-control" questions={pestQuestions} heading="Let's talk about your concern."/>
  </div>;
}
