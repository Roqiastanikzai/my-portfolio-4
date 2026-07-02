import React from 'react';

export default function ProjectCard({project}){
  return (
    <article className="card" aria-labelledby={`proj-${project.id}`}>
      <h3 id={`proj-${project.id}`}>{project.title}</h3>
      <p className="card-desc">{project.desc}</p>
      <p className="case-study"><strong>Problem:</strong> {project.problem}</p>
      <p className="case-study"><strong>Solution:</strong> {project.solution}</p>
      <p className="case-study"><strong>Outcome:</strong> {project.outcome}</p>
      <p className="badges">{project.tech.map(t=> <span key={t} className="badge">{t}</span>)}</p>
      <p className="card-links">
        <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
        <a href={project.repo} target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
    </article>
  );
}
