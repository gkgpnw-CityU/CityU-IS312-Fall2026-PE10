import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="Page not found">
      <p className="lead">That page doesn't exist.</p>
      <Link className="btn btn-primary" to="/">Back to About</Link>
    </PageHero>
  );
}
