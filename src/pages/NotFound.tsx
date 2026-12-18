import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
export function NotFound() {
  return <section className="shell empty-state"><h1>We couldn't find that page.</h1><p>Let's get you back to the services you need.</p><Link className="btn btn-primary" to="/"><ArrowLeft size={18} /> Back home</Link></section>;
}
