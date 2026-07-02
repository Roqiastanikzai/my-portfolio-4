import React from 'react';

export default function Footer(){
  return (
    <footer>
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Roqia Stanikzai. All rights reserved.</p>
        <p className="socials">
          <a href="https://github.com/Roqiastanikzai" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">GitHub</a>
          <a href="#" aria-label="LinkedIn profile">LinkedIn</a>
        </p>
      </div>
    </footer>
  );
}
