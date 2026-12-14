import { profile } from '../data/profile.js';

export default function ContactLinks({ className = '' }) {
  return (
    <ul className={`contact-links ${className}`}>
      <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
      <li><a href={`tel:${profile.phone.replaceAll('.', '')}`}>{profile.phone}</a></li>
      <li>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </li>
      <li className="muted">{profile.location}</li>
    </ul>
  );
}
