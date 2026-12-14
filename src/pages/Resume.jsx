import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import ContactLinks from '../components/ContactLinks.jsx';
import { experience } from '../data/experience.js';
import { education, certifications, profile } from '../data/profile.js';

function ExperienceItem({ job, open, onToggle }) {
  const panelId = `panel-${job.id}`;
  return (
    <li className={`exp-item ${open ? 'is-open' : ''}`}>
      <h3 className="exp-heading">
        <button
          className="exp-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="exp-title">
            <span className="exp-role">{job.role}</span>
            <span className="exp-company">{job.company}</span>
          </span>
          <span className="exp-meta">
            <span>{job.location}</span>
            <span>{job.dates}</span>
          </span>
          <span className="exp-icon" aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
      </h3>
      <div id={panelId} className="exp-panel" hidden={!open}>
        <ul className="exp-bullets">
          {job.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      </div>
    </li>
  );
}

export default function Resume() {
  const [openIds, setOpenIds] = useState(() => new Set([experience[0].id]));
  const allOpen = openIds.size === experience.length;

  const toggle = (id) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const toggleAll = () =>
    setOpenIds(allOpen ? new Set() : new Set(experience.map((j) => j.id)));

  return (
    <>
      <PageHero eyebrow="Résumé" title={profile.name}>
        <ContactLinks />
        <button className="btn btn-outline hero-print" onClick={() => window.print()}>
          Print résumé
        </button>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Professional Experience</h2>
            <button className="btn btn-ghost" onClick={toggleAll} aria-label={allOpen ? 'Collapse all roles' : 'Expand all roles'}>
              {allOpen ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
          <ul className="exp-list">
            {experience.map((job) => (
              <ExperienceItem
                key={job.id}
                job={job}
                open={openIds.has(job.id)}
                onToggle={() => toggle(job.id)}
              />
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Education</h2>
          <div className="edu-grid">
            {education.map((e) => (
              <article className="edu-card" key={e.degree}>
                <div className="edu-top">
                  <span>{e.status}</span>
                  <span>{e.date}</span>
                </div>
                <h3>{e.degree}</h3>
                <p className="muted">{e.school}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Certifications</h2>
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={c.name}>
                <span className="cert-name">{c.name}</span>
                <span className="muted small">{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
