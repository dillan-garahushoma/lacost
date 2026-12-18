/** Original line-art stages; each scene is decorative and explained by its adjacent text. */
export function ProcessArt({ step }: { step: 'request' | 'confirm' | 'arrange' }) {
  return <svg viewBox="0 0 300 170" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="process-art">
    <ellipse cx="150" cy="151" rx="94" ry="8" fill="#e7e7df"/>
    <circle cx="151" cy="83" r="67" fill={step === 'confirm' ? '#f7efcc' : '#e8eefb'}/>
    <g stroke="#252b32" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      {step === 'request' && <>
        <rect x="107" y="15" width="76" height="133" rx="12" fill="#faf9f6"/>
        <path d="M129 28h31M136 135h18"/>
        <rect x="119" y="48" width="52" height="42" rx="6" fill="#e8eefb" stroke="#2563eb"/>
        <path d="m131 68 8 8 17-18" stroke="#2563eb" strokeWidth="2.7"/>
        <path d="M120 102h47M120 115h35"/>
        <path d="M174 59h56a7 7 0 0 1 7 7v21a7 7 0 0 1-7 7h-9l-12 12V94h-35a7 7 0 0 1-7-7V66a7 7 0 0 1 7-7Z" fill="#ffcc05"/>
        <path d="M184 75h35M184 83h22"/>
        <path d="M78 30l-8-8M72 43H59" stroke="#2563eb"/>
      </>}
      {step === 'confirm' && <>
        <rect x="83" y="37" width="127" height="109" rx="8" fill="#faf9f6"/>
        <path d="M83 60h127M108 27v20M185 27v20"/>
        <path d="M101 78h23m14 0h22M101 92h23m14 0h22M101 106h23m14 0h22M101 120h20"/>
        <circle cx="203" cy="110" r="34" fill="#e8eefb" stroke="#2563eb"/>
        <path d="m189 110 10 10 19-23" stroke="#2563eb" strokeWidth="3"/>
        <path d="M230 39l10-9M236 52h12" stroke="#2563eb"/>
      </>}
      {step === 'arrange' && <>
        <path d="M70 84 151 25l82 59" fill="#faf9f6"/>
        <path d="M86 75v70h130V75" fill="#faf9f6"/>
        <path d="M136 145v-45h31v45" fill="#e8eefb"/>
        <path d="M97 94h26v24H97zM179 94h26v24h-26z" fill="#e8eefb"/>
        <path d="M70 145h166"/>
        <path d="M185 48V24h17v37" fill="#ffcc05"/>
        <circle cx="220" cy="121" r="29" fill="#ffcc05"/>
        <path d="m208 121 9 9 16-20" strokeWidth="2.8"/>
        <path d="M69 37l-10-8M58 48H46" stroke="#2563eb"/>
      </>}
    </g>
  </svg>;
}
