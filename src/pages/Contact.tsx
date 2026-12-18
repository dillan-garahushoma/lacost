import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PHONE, PHONE_URI, WA_URL } from '@/lib/services';
export function Contact() {
  return <section className="shell contact-page section"><div><h1>Let's talk.</h1><p className="lead">Need a delivery, a repair or help with a pest concern? Speak to Elias about your request.</p><Link to="/quote" className="btn btn-primary">Request a quote <ArrowUpRight size={18} /></Link></div><div className="contact-options"><a href={PHONE_URI}><Phone size={25}/><div><h2>Give us a call</h2><p>{PHONE}</p></div><ArrowUpRight size={23}/></a><a href={WA_URL} target="_blank" rel="noreferrer"><MessageCircle size={25}/><div><h2>Chat on WhatsApp</h2><p>Send a direct message to Elias</p></div><ArrowUpRight size={23}/></a><div><MapPin size={25}/><div><h2>Service area</h2><p>Durban and surrounding areas, KwaZulu-Natal</p></div></div></div></section>;
}
