import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WA_URL } from '@/lib/services';
export function ContactBand() {
  return <section className="shell contact-band-wrap"><div className="contact-band">
    <div className="contact-band-copy"><h2>Let's get it sorted.</h2><p>Tell us what you need. We’ll take it from there, one conversation at a time.</p>
      <div className="actions"><Link className="btn btn-primary" to="/quote">Request a quote <ArrowUpRight size={18} /></Link><a className="btn btn-secondary" href={WA_URL} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp Elias</a></div></div>
    <svg viewBox="0 0 330 220" className="band-art" aria-hidden="true" fill="none"><g stroke="currentColor" strokeWidth="1.5" opacity=".7"><circle cx="172" cy="110" r="91"/><circle cx="172" cy="110" r="65"/><circle cx="172" cy="110" r="38"/><path d="M172 5v210M66 110h212M99 37l146 146M99 183L245 37" strokeDasharray="4 7"/><path d="M147 82h77v50h-21l-15 16v-16h-41z" fill="#faf9f6" stroke="#202020" strokeWidth="2"/><path d="M108 64h67v40h-12l-11 13v-13h-44z" fill="#ffcb05" stroke="#202020" strokeWidth="2"/><path d="M122 84h38M162 98h40M162 108h28" stroke="#202020" strokeWidth="2"/></g></svg>
  </div></section>;
}
