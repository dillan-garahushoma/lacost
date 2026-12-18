import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const questions = [
  ['Where do you operate?', 'LA COST serves Durban and surrounding areas. Please share your suburb or delivery locations so Elias can confirm coverage before arranging a service.'],
  ['How much will it cost?', 'Pricing depends on the service and the details of your request. Request a quote with the relevant details and confirm the price directly with Elias.'],
  ['Can I request more than one service?', 'Yes. Start with one service in the enquiry form and mention any other work in your message. You can also contact Elias directly.'],
  ['Is submitting an enquiry the same as booking?', 'No. The form prepares a WhatsApp message for you to send. Your appointment, scope and pricing are only confirmed when agreed directly with LA COST.'],
] as const;
export function Faq() {
  return <div className="home-faq" aria-labelledby="faq-title">
    <h2 id="faq-title">Before you book.</h2>
    <div className="faq-list">{questions.map(([q,a]) => <details key={q}><summary>{q}<Plus size={20} /></summary><p>{a}</p></details>)}</div>
    <p className="faq-contact">Still have a question? <Link className="text-link" to="/contact">Get in touch.</Link></p>
  </div>;
}
