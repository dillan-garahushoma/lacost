import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MessageCircle, LockKeyhole } from 'lucide-react';
import { getService, services, type ServiceId, PHONE, PHONE_URI } from '@/lib/services';
import { GlowCard } from '@/components/ui/spotlight-card';
import { Button } from '@/components/ui/button';
import { emptyDraft, initialDraft, validateDetails, validateName, whatsappQuoteUrl, makeMessage, type QuoteDraft, type QuoteErrors } from '@/features/quote/model';

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: ReactNode }) {
  return <div className="field"><label htmlFor={name}>{label}</label>{children}{error && <p id={name+'-error'} className="field-error" role="alert">{error}</p>}</div>;
}
function QuoteFlow({ initial }: { initial: QuoteDraft }) {
  const [draft,setDraft] = useState(initial);
  const [step,setStep] = useState(initial.service ? 2 : 1);
  const [errors,setErrors] = useState<QuoteErrors>({});
  const [ready,setReady] = useState(false);
  const [copyStatus,setCopyStatus] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const service = getService(draft.service);
  const didMount = useRef(false);
  useEffect(() => { if(didMount.current) heading.current?.focus(); didMount.current = true; }, [step,ready]);
  function update<K extends keyof QuoteDraft>(key: K, value: QuoteDraft[K]) {
    setDraft(d => ({...d,[key]:value}));
    setErrors(e => ({...e,[key]:undefined})); setReady(false); setCopyStatus('');
  }
  function pick(id: ServiceId) {
    setDraft(d => d.service === id ? d : {...emptyDraft,service:id,name:d.name});
    setErrors({}); setReady(false); setCopyStatus(''); setStep(2);
  }
  function next(e: FormEvent) {
    e.preventDefault();
    if (step === 2) {
      const result = validateDetails(draft);
      setErrors(result);
      if (!Object.keys(result).length) setStep(3);
    } else if(step === 3 && !ready) {
      const err = validateName(draft.name);
      if(err) setErrors({name:err});
      else { setErrors({}); setReady(true); }
    }
  }
  function field(name: keyof QuoteDraft, label: string, placeholder = '', type = 'text', maxLength = 100) {
    return <Field name={name} label={label} error={errors[name]}><input id={name} name={name} type={type} value={draft[name]} maxLength={maxLength} placeholder={placeholder} onChange={e=>update(name,e.target.value)} aria-invalid={!!errors[name]} aria-describedby={errors[name]?name+'-error':undefined} autoComplete={name==='name'?'name':'off'} /></Field>;
  }
  async function copyMessage() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(makeMessage(draft)); setCopyStatus('Message copied.');
    } catch {
      setCopyStatus('Copy is unavailable. Select the message preview and copy it manually.');
    }
  }
  return <section className="shell quote-layout">
    <aside className="quote-sidebar"><Link to="/" className="back-link"><ArrowLeft size={16} /> Back home</Link><h1>Let’s get<br />it sorted.</h1><p>Tell us a little about the job so Elias has the details he needs to discuss your quote.</p><div className="quote-phone"><MessageCircle size={23} /><div>Prefer to talk?<a href={PHONE_URI}>{PHONE}</a></div></div><div className="quote-line" aria-hidden="true"/></aside>
    <div className="quote-panel">
      <ol className="stepper" aria-label="Quote progress">{['Service','Job details','Review'].map((label,i) => <li key={label} aria-current={step===i+1?'step':undefined} className={step>=i+1?'active':''}><span>{step>i+1?<Check size={15}/>:i+1}</span>{label}</li>)}</ol>
      <h2 ref={heading} tabIndex={-1}>{step===1?'What needs attention?':step===2?'Tell us about the job.':ready?'Your message is ready.':'Who should we speak to?'}</h2>
      {step===1?<div className="quote-options">{services.map(s=><GlowCard key={s.id} className="quote-option" customSize><button type="button" onClick={()=>pick(s.id)}><span className="quote-icon"><s.icon size={25}/></span><span><strong>{s.title}</strong><small>{s.description}</small></span><ArrowRight size={20}/></button></GlowCard>)}</div>:
      ready?<div className="review-content"><p className="review-note">Open WhatsApp to review and send this message to Elias. This is a request, not a confirmed booking.</p><pre className="message-preview" tabIndex={0}>{makeMessage(draft)}</pre><div className="actions"><a href={whatsappQuoteUrl(draft)} target="_blank" rel="noreferrer" className="btn btn-primary"><MessageCircle size={19}/> Open WhatsApp <ArrowRight size={17}/></a><Button onClick={copyMessage} className="btn-secondary">Copy message</Button></div><p aria-live="polite" className="copy-status">{copyStatus}</p><Button className="btn-subtle" onClick={()=>setReady(false)}><ArrowLeft size={16}/> Edit details</Button></div>:
      <form onSubmit={next} noValidate className="quote-form">
        {step===2 && service && <>
          <div className="selected-service"><service.icon size={20}/><strong>{service.title}</strong><button type="button" onClick={()=>setStep(1)} className="text-link">Change</button></div>
          <Field name="task" label="What do you need help with?" error={errors.task}><select id="task" value={draft.task} onChange={e=>update('task',e.target.value)} aria-invalid={!!errors.task} aria-describedby={errors.task?'task-error':undefined}><option value="">Select a request</option>{service.tasks.map(t=><option key={t}>{t}</option>)}</select></Field>
          {draft.service==='delivery' ? <div className="field-row">{field('pickup','Collection suburb','e.g. Pinetown')}{field('destination','Destination suburb','e.g. Durban Central')}</div>:field('suburb','Your suburb','e.g. Westville')}
          <Field name="details" label={draft.service==='delivery'?'What are we delivering?':'Describe what needs attention'} error={errors.details}><textarea id="details" value={draft.details} onChange={e=>update('details',e.target.value)} placeholder={draft.service==='delivery'?'Parcel size, number of items, approximate weight…':'A short description of the issue or work…'} rows={4} maxLength={1000} aria-invalid={!!errors.details} aria-describedby={errors.details?'details-error':undefined}/></Field>
          {field('preferredDate','Preferred date (optional)','','date')}
        </>}
        {step===3 && <>{field('name','Your name','Full name','text',80)}<p className="review-note"><LockKeyhole size={16}/> Your details stay in this page until you choose to open WhatsApp. We don't send a form automatically.</p></>}
        {Object.values(errors).some(Boolean) && <p className="field-error" role="status">Please check the highlighted fields.</p>}
        <div className="quote-controls"><Button className="btn-subtle" onClick={()=>{setErrors({});setStep(step-1)}}><ArrowLeft size={18}/> Back</Button><Button type="submit">{step===2?'Continue':'Prepare message'}<ArrowRight size={18}/></Button></div>
      </form>}
    </div>
  </section>;
}
export function QuotePage() {
  const [params] = useSearchParams();
  const location = useLocation();
  return <QuoteFlow key={location.key + params.toString()} initial={initialDraft(params, location.state)} />;
}
