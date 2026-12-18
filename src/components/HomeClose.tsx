import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WA_URL } from '@/lib/services';
import { Faq } from './Faq';

export function HomeClose() {
  return <section className="shell home-close" aria-label="Answers and contact options">
    <Faq/>
    <aside className="home-contact" aria-labelledby="home-contact-title">
      <div className="contact-illustration" aria-hidden="true">
        <svg viewBox="0 0 270 170" fill="none">
          <circle cx="136" cy="88" r="66" fill="#e2eafb"/>
          <ellipse cx="136" cy="151" rx="90" ry="7" fill="#cfd9e9" fillOpacity=".65"/>
          <g stroke="#202020" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M62 27h113a12 12 0 0 1 12 12v53a12 12 0 0 1-12 12H94l-27 21v-21h-5a12 12 0 0 1-12-12V39a12 12 0 0 1 12-12Z" fill="#faf9f6"/>
            <path d="M73 49h83M73 64h62M73 80h72" stroke="#2563eb"/>
            <path d="M149 86h69a10 10 0 0 1 10 10v31a10 10 0 0 1-10 10h-7v15l-23-15h-39a10 10 0 0 1-10-10V96a10 10 0 0 1 10-10Z" fill="#ffcc05"/>
            <circle cx="163" cy="112" r="2.5" fill="#202020"/><circle cx="184" cy="112" r="2.5" fill="#202020"/><circle cx="205" cy="112" r="2.5" fill="#202020"/>
            <path d="m202 35 13-10M208 48h18M39 44l-9-7" stroke="#2563eb"/>
          </g>
        </svg>
      </div>
      <div className="home-contact-copy">
        <h2 id="home-contact-title">Let's get it sorted.</h2>
        <p>Tell Elias what you need, and agree the next steps together.</p>
        <div className="actions"><Link className="btn btn-primary" to="/quote">Request a quote <ArrowUpRight size={18}/></Link><a className="btn btn-secondary" href={WA_URL} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a></div>
      </div>
    </aside>
  </section>;
}
