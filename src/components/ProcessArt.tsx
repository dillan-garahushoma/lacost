import { useId } from 'react';

/** Original, lightweight line-art scenes. Decorative, with adjacent accessible explanations. */
export function ProcessArt({ step }: { step: 'request' | 'confirm' | 'arrange' }) {
  const id = useId();
  return <svg viewBox="0 0 300 152" fill="none" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="process-art">
    <defs><pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#cdd5df"/></pattern></defs>
    <path d="M44 128H256" stroke="#bbbcb6" strokeWidth="1.5" strokeDasharray="3 6"/>
    <circle cx="150" cy="75" r="65" fill={'url(#'+id+')'}/>
    <g stroke="#252b32" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {step === 'request' && <>
        <rect x="102" y="16" width="72" height="117" rx="10" fill="#FAF9F6"/><path d="M122 30h32M130 121h16"/>
        <rect x="113" y="47" width="50" height="34" rx="5" fill="#E6EDFD"/><path d="m123 63 6 6 12-14" stroke="#2563eb"/>
        <path d="M117 94h43M117 104h29"/>
        <path d="M171 61h50v26h-12l-7 8v-8h-31z" fill="#ffcb05"/><path d="M182 73h28"/>
      </>}
      {step === 'confirm' && <>
        <rect x="97" y="30" width="106" height="100" rx="6" fill="#FAF9F6"/><path d="M97 49h106M117 23v17M182 23v17"/>
        <path d="M114 65h22m11 0h22M114 78h22m11 0h22M114 91h22m11 0h22"/><circle cx="185" cy="99" r="25" fill="#E6EDFD" stroke="#2563eb"/><path d="m174 99 8 8 15-18" stroke="#2563eb" strokeWidth="3"/>
        <path d="M215 38l13-9M219 47h17" stroke="#e6b300"/>
      </>}
      {step === 'arrange' && <>
        <path d="m68 77 84-58 84 58" fill="#FAF9F6"/><path d="M82 72v57h137V66" fill="#FAF9F6"/>
        <path d="M136 128V87h31v42M92 90h27v22H92zM179 90h27v22h-27z" fill="#E6EDFD"/>
        <path d="M64 129h173"/><path d="M189 29V17h17v24" fill="#ffcb05"/>
        <circle cx="215" cy="107" r="26" fill="#ffcb05"/><path d="m204 107 8 8 16-18" strokeWidth="3"/>
      </>}
    </g>
  </svg>;
}
