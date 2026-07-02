import React from 'react';

export default function About(){
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="container">
        <h2 id="about-heading">About Me</h2>
        <p>I’m a frontend developer focused on React, usability, and performance. I enjoy building accessible interfaces and learning new technologies.</p>
        <p>Career goal: Move into a frontend engineering role where I can contribute to production products, mentor others, and ship accessible features.</p>
        <p className="small">Work philosophy: Learn by doing, iterate quickly, and prioritize users.</p>
      </div>
    </section>
  );
}
