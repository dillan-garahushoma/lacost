import { Link } from 'react-router-dom';
import { PHONE, PHONE_URI } from '@/lib/services';
export function Privacy() {
  return <section className="shell section text-page"><h1>Privacy</h1><p>This website’s quote builder processes your service details in your browser to prepare a message. The website does not automatically send or save that message.</p><h2>WhatsApp enquiries</h2><p>When you choose to open WhatsApp, the message is passed to WhatsApp for you to review and send. Information you choose to share is handled through that service and your conversation with LA COST. Avoid including unnecessary sensitive information.</p><h2>Website hosting</h2><p>The website’s hosting service may process standard connection and access logs to operate the site.</p><h2>Questions</h2><p>For questions about your information or a service enquiry, contact Elias on <a href={PHONE_URI}>{PHONE}</a>.</p><Link className="text-link" to="/contact">Contact LA COST</Link></section>;
}
