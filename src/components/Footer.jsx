import ContactLinks from './ContactLinks.jsx';
import { profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <ContactLinks />
      </div>
    </footer>
  );
}
