import { useEffect, useMemo, useRef, useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import { projects } from '../data/projects.js';

const ALL = 'All';

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-dialog-title"
    >
      {project && (
        <div className="dialog-body">
          <img src={project.image} alt="" />
          <div className="dialog-text">
            <p className="eyebrow">{project.category}</p>
            <h2 id="project-dialog-title">{project.title}</h2>
            <p>{project.description}</p>
            <p className="muted small">Full write-up coming soon on Substack.</p>
            <button className="btn btn-outline" onClick={onClose} autoFocus>Close</button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState(ALL);
  const [selected, setSelected] = useState(null);

  const categories = useMemo(
    () => [ALL, ...new Set(projects.map((p) => p.category))],
    []
  );
  const visible = filter === ALL ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <PageHero eyebrow="Portfolio" title="Projects">
        <p className="lead">
          A selection of security, automation, and infrastructure work. Select a project to
          take a closer look.
        </p>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter projects by category">
            {categories.map((c) => (
              <button
                key={c}
                className={`chip-btn ${filter === c ? 'is-active' : ''}`}
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <ul className="project-grid">
            {visible.map((p) => (
              <li key={p.id}>
                <button className="project-card" onClick={() => setSelected(p)}>
                  <span className="project-img">
                    <img src={p.image} alt="" loading="lazy" />
                  </span>
                  <span className="project-text">
                    <span className="eyebrow">{p.category}</span>
                    <span className="project-title">{p.title}</span>
                    <span className="project-desc">{p.description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
