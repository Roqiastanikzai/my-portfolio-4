import React, {useState} from 'react';
import ProjectCard from './ProjectCard';

const SAMPLE_PROJECTS = [
  {id:1, title:'Todo App', desc:'A todo app with persistence and filters.', tech:['React','LocalStorage'], demo:'#', repo:'#',
    problem:'Hard to manage tasks across sessions', solution:'Persist tasks to LocalStorage with filtering and accessibility improvements', outcome:'Improved productivity and clean UI'},
  {id:2, title:'Recipe Finder', desc:'Search recipes with external API and responsive UI.', tech:['React','API','CSS'], demo:'#', repo:'#',
    problem:'Finding recipes was slow and unfriendly', solution:'Integrated fast search API and responsive design with caching', outcome:'Faster search and higher user engagement'},
  {id:3, title:'Portfolio', desc:'This portfolio site with accessibility and performance in mind.', tech:['React','HTML','CSS'], demo:'#', repo:'#',
    problem:'Student projects lacked polish', solution:'Rebuilt into a professional portfolio with accessibility and performance', outcome:'Ready for job applications'}
];

export default function Projects(){
  const [query, setQuery] = useState('');
  const filtered = SAMPLE_PROJECTS.filter(p => (
    p.title.toLowerCase().includes(query.toLowerCase()) || p.tech.join(' ').toLowerCase().includes(query.toLowerCase())
  ));

  return (
    <section id="projects" className="projects" aria-labelledby="projects-heading">
      <div className="container">
        <h2 id="projects-heading">Projects</h2>
        <label htmlFor="project-search" className="visually-hidden">Search projects</label>
        <input id="project-search" className="search" placeholder="Search projects or tech (React, API)" value={query} onChange={e=>setQuery(e.target.value)} />

        <div className="grid">
          {filtered.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}
