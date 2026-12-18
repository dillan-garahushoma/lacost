import { MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { homeCoverageVisual } from '@/lib/home-visuals';

/** Schematic illustration, not a geographic map or a promise of exact coverage. */
function NeighbourhoodArt() {
  return <svg viewBox="0 0 700 330" className="local-art" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="local-ground" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#edf1fa"/><stop offset="1" stopColor="#f4f0e6"/></linearGradient>
    </defs>
    <rect x="0" y="0" width="700" height="330" rx="22" fill="url(#local-ground)"/>
    <circle cx="524" cy="66" r="46" fill="#ffcc05" opacity=".58"/>
    <path d="M0 162c111-57 174-58 274 0s154 62 258 4 122-21 168 5v159H0Z" fill="#e1e8f3"/>
    <path d="M0 198c107-35 197-53 325 1s229 40 375-13v144H0Z" fill="#efede4"/>
    <g stroke="#687382" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M40 188h107v-62l-54-43-53 43v62Z" fill="#faf9f6"/><path d="m31 132 62-50 62 50M82 188v-37h24v37M52 143h20v19H52zM116 143h20v19h-20z" fill="#e2eafa"/>
      <path d="M194 193h121v-67l-60-43-61 43v67Z" fill="#faf9f6"/><path d="m184 132 71-50 70 50M242 193v-37h25v37M208 143h23v20h-23zM280 143h23v20h-23z" fill="#e2eafa"/>
      <path d="M468 188h120v-65l-59-44-61 44v65Z" fill="#faf9f6"/><path d="m458 131 71-53 70 53M514 188v-40h28v40M480 140h23v23h-23zM551 140h23v23h-23z" fill="#e2eafa"/>
      <path d="M358 195V99h55v96M373 115h12v18h-12zM388 115h12v18h-12zM373 142h12v17h-12zM388 142h12v17h-12z" fill="#faf9f6"/>
      <path d="M610 190v-47m0 7c-24 0-23-37 0-58 22 21 23 58 0 58ZM161 191v-29m0 3c-16 0-15-25 0-40 15 15 16 40 0 40Z" fill="#d7e3d6"/>
    </g>
    <path d="M0 247c87-25 138 9 217-5s107-46 172-33 125 52 180 29 80-36 131-21" stroke="#faf9f6" strokeWidth="22" strokeLinecap="round"/>
    <path d="M0 247c87-25 138 9 217-5s107-46 172-33 125 52 180 29 80-36 131-21" stroke="#2563eb" strokeWidth="2.7" strokeDasharray="7 9" strokeLinecap="round"/>
    <g stroke="#252b32" strokeWidth="2" strokeLinejoin="round">
      <path d="M281 229h67l22 25v27h-89v-52Z" fill="#ffcc05"/>
      <path d="M348 229v25h22M281 251h67M299 229v22" fill="#faf9f6"/>
      <rect x="286" y="232" width="55" height="18" fill="#ffcc05" stroke="none"/>
      <circle cx="300" cy="281" r="10" fill="#252b32"/><circle cx="353" cy="281" r="10" fill="#252b32"/>
      <circle cx="300" cy="281" r="4" fill="#f4f0e6" stroke="none"/><circle cx="353" cy="281" r="4" fill="#f4f0e6" stroke="none"/>
    </g>
    <g fill="#2563eb"><path d="M72 186a23 23 0 0 1 46 0c0 12-10 24-23 41-13-17-23-29-23-41Z"/><circle cx="95" cy="186" r="7" fill="#faf9f6"/><path d="M530 191a23 23 0 0 1 46 0c0 12-10 22-23 40-13-18-23-28-23-40Z"/><circle cx="553" cy="191" r="7" fill="#faf9f6"/></g>
  </svg>;
}

export function LocalCoverage() {
  return <section className="shell home-local" aria-labelledby="local-title">
    {homeCoverageVisual ? <div className="local-image-slot"><img src={homeCoverageVisual.src} alt={homeCoverageVisual.alt} style={{objectPosition:homeCoverageVisual.position}} loading="lazy" decoding="async"/></div> : <NeighbourhoodArt/>}
    <div className="local-copy">
      <p className="local-location"><MapPin size={20} strokeWidth={1.8}/> Durban & surrounding areas</p>
      <h2 id="local-title">Close to home.</h2>
      <p>For deliveries, upkeep and pest concerns, tell us where you are so Elias can confirm availability for your job.</p>
      <Link className="text-link" to="/contact">Ask about your area <ArrowUpRight size={18}/></Link>
    </div>
  </section>;
}
