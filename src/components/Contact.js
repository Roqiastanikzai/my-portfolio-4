import React, {useState, useEffect} from 'react';

export default function Contact(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(()=>{
    const data = JSON.parse(localStorage.getItem('contact-form') || 'null');
    if(data){ setName(data.name||''); setEmail(data.email||''); setMessage(data.message||''); }
  },[]);

  function handleSubmit(e){
    e.preventDefault();
    if(!name || !email || !message) return alert('Please complete all fields.');
    localStorage.setItem('contact-form', JSON.stringify({name,email,message}));
    setSaved(true);
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading">Contact</h2>
        <p>I’m open to internships, collaborations, and freelance opportunities. Send a message and I’ll reply promptly.</p>
        <form onSubmit={handleSubmit} className="contact-form">
          <label htmlFor="name">Name</label>
          <input id="name" value={name} onChange={e=>setName(e.target.value)} required aria-required="true" />

          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required aria-required="true" />

          <label htmlFor="message">Message</label>
          <textarea id="message" rows="6" value={message} onChange={e=>setMessage(e.target.value)} required aria-required="true" />

          <button type="submit" className="btn primary">Send Message</button>
          {saved && <p className="saved" role="status" aria-live="polite">Message saved locally.</p>}
        </form>
      </div>
    </section>
  );
}
