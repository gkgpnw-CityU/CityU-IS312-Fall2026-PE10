import { Link } from 'react-router-dom';
import headshot from '../assets/headshot.png';
import ContactLinks from '../components/ContactLinks.jsx';
import { profile, bio, focusAreas, toolkit, certifications } from '../data/profile.js';

export default function Home() {
  return (
    <>
      <section className="hero hero-home">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">{profile.title} · {profile.location}</p>
            <h1>{profile.name}</h1>
            <p className="lead">
              I help organizations detect threats sooner, close security gaps, and explain
              risk in plain language, across enterprise hybrid-cloud and Microsoft environments.
            </p>
            <ContactLinks />
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/resume">View résumé</Link>
              <Link className="btn btn-outline" to="/portfolio">See projects</Link>
            </div>
          </div>
          <img
            className="headshot"
            src={headshot}
            alt="Portrait of Griffin Gallagher"
            width="280"
            height="280"
          />
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <h2>About</h2>
          <div className="prose">
            {bio.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What I do</h2>
          <div className="card-grid">
            {focusAreas.map((f) => (
              <article className="card" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <h2>Right now</h2>
          <div className="prose">
            <p>
              I'm finishing my <strong>B.S. in Cybersecurity at City University of Seattle</strong>{' '}
              (expected Q1 2027) while working full time as a cybersecurity engineer. My
              day-to-day centers on vulnerability management and threat hunting.
            </p>
            <p>
              I'm especially interested in where security meets AI. I regularly use tools like
              Microsoft Security Copilot, Azure Copilot, and Claude Code to build evidence-based
              risk assessments and response plans quickly.
            </p>
            <p>
              I also care about good documentation. As someone who follows vendor guides daily, I
              know how much a clear lab or setup guide matters, and I aim to write the kind of
              playbooks and job aids I'd want to read.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <h2>Toolkit</h2>
          <div>
            <ul className="chips">
              {toolkit.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="muted small">
              Certified: {certifications.map((c) => c.name.replace(/ \(.*\)/, '')).join(' · ')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
