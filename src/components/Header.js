import React, {useState, useEffect} from 'react';

export default function Header(){
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
  });

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  },[dark]);

  return (
    <header>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#home">Roqia Stanikzai</a>

        <div className="nav-actions">
          <a className="btn" href="https://github.com/Roqiastanikzai" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">GitHub</a>
          <button className="theme-toggle btn" aria-pressed={dark} onClick={()=>setDark(d=>!d)} aria-label="Toggle dark mode">
            {dark ? 'Light' : 'Dark'}
          </button>

          <button className="menu-toggle btn" aria-expanded={open} aria-label="Toggle menu" onClick={()=>setOpen(o=>!o)}>
            Menu
          </button>
        </div>

        <ul className={`nav-list ${open ? 'open' : ''}`}>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a></li>
          <li><a href="https://github.com/Roqiastanikzai" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        </ul>
      </nav>
    </header>
  );
}
