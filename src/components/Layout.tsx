import { useEffect, useState } from 'react';
import { Outlet, Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Brand } from './Brand';
import { PHONE, PHONE_URI, WA_URL, quoteUrl, services, serviceUrl } from '@/lib/services';

export function Layout() {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setMenu(false);
    const service = services.find(item => location.pathname === serviceUrl(item.id));
    const titles: Record<string,string> = {'/services':'Services', '/about':'About', '/contact':'Contact', '/quote':'Request a quote', '/privacy':'Privacy'};
    document.title = location.pathname === '/' ? 'LA COST — Everyday services, made simpler.' : (service?.title ?? titles[location.pathname] ?? 'Page not found') + ' | LA COST';
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
    else requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'start' }));
  }, [location.pathname, location.search, location.hash]);
  useEffect(() => {
    function close(e: KeyboardEvent) { if (e.key === 'Escape') setMenu(false); }
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header">
      <div className="shell nav-inner">
        <Brand />
        <nav aria-label="Main navigation" className={menu ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link className="btn btn-primary mobile-only" to={quoteUrl()}>Request a quote <ArrowUpRight size={17} /></Link>
        </nav>
        <div className="nav-right"><a className="nav-phone" href={PHONE_URI}><Phone size={16} /> {PHONE}</a>
          <Link className="btn btn-primary nav-cta" to={quoteUrl()}>Get a quote <ArrowUpRight size={17} /></Link>
          <button className="menu-button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
    <main id="main"><Outlet /></main>
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-brand"><Link to="/" aria-label="LA COST home"><img src="/media/la-cost-logo.png" alt="LA COST — We cost you less" width="550" height="427" /></Link><p>Local delivery, property maintenance and pest control in Durban and surrounding areas.</p></div>
        <div><h2>Services</h2>{services.map(s => <Link key={s.id} to={serviceUrl(s.id)}>{s.title}</Link>)}</div>
        <div><h2>Company</h2><Link to="/about">About LA COST</Link><Link to="/contact">Contact</Link><Link to="/quote">Request a quote</Link><Link to="/privacy">Privacy</Link></div>
        <div><h2>Speak to Elias</h2><a href={PHONE_URI}><Phone size={16} />{PHONE}</a><a href={WA_URL} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a><p><MapPin size={16} /> Durban, KwaZulu-Natal</p></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} LA COST</span><span>We cost you less.</span></div>
    </footer>
  </>;
}
