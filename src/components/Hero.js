import React from 'react';

export default function Hero(){
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <h1 id="hero-heading">Hi, I’m Roqia Stanikzai — a React developer building fast, accessible, and creative apps.</h1>
        <p className="subtitle">I build user-first interfaces and craft performant, accessible experiences.</p>
        <p className="hero-ctas">
          <a href="#projects" className="btn primary">View My Projects</a>
          <a href="#contact" className="btn">Let’s Connect</a>
        </p>
      </div>
    </section>
  );
}
