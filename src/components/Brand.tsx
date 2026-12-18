import { Link } from 'react-router-dom';
export function Brand() {
  return <Link className="brand" to="/" aria-label="LA COST home">LA<span>COST</span><i aria-hidden="true" /></Link>;
}
