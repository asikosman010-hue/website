'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function ContactPage() {
  const [contactSuccess, setContactSuccess] = useState(false);
  const cnRef = useRef<HTMLInputElement>(null);
  const ceRef = useRef<HTMLInputElement>(null);
  const cmRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('vis');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fu').forEach(el => io.observe(el));

    return () => io.disconnect();
  }, []);

  const subContact = () => {
    const n = cnRef.current?.value;
    const e = ceRef.current?.value;
    const m = cmRef.current?.value;
    if (!n || !e || !m) {
      alert('Please fill in your name, email and message.');
      return;
    }
    setContactSuccess(true);
  };

  return (
    <div style={{ paddingTop: '80px' }}>
      <section id="contact" style={{ padding: '7rem 0' }}>
        <div className="wrap">
          <div className="fu" style={{ marginBottom: '3rem' }}><div className="eyebrow">Get In Touch</div><h2>Visit us or send<br />a <em>message.</em></h2></div>
          <div className="contact-grid">
            <div className="fu">
              <div className="ci"><div className="ci-ic">📞</div><div className="ci-tx"><h4>Phone</h4><a href="tel:9028274746">(902) 827-4746</a></div></div>
              <div className="ci"><div className="ci-ic">✉️</div><div className="ci-tx"><h4>Email</h4><a href="mailto:dentist@bellaliant.com">dentist@bellaliant.com</a></div></div>
              <div className="ci"><div className="ci-ic">📍</div><div className="ci-tx"><h4>Address</h4><p>5141 Nova Scotia Trunk 7<br />Porters Lake, NS B3E 1M1</p></div></div>
              <div className="ci"><div className="ci-ic">🕐</div><div className="ci-tx"><h4>Hours</h4><p>Mon–Wed: 8am–6pm · Thu: 8am–5pm<br />Fri: 8am–3pm · Sat–Sun: Closed</p></div></div>
              <div className="map-w">
                <iframe src="https://maps.google.com/maps?q=5141+Nova+Scotia+Trunk+7,+Porters+Lake,+NS&output=embed" allowFullScreen loading="lazy" title="Location"></iframe>
              </div>
            </div>
            <div className="form-w fu d1">
              <h3>Send Us a Message</h3>
              {!contactSuccess ? (
                <div id="cform">
                  <div className="fg"><label>Full Name</label><input type="text" placeholder="Jane Smith" id="cn" ref={cnRef} /></div>
                  <div className="fr">
                    <div className="fg"><label>Email</label><input type="email" placeholder="you@email.com" id="ce" ref={ceRef} /></div>
                    <div className="fg"><label>Phone</label><input type="tel" placeholder="(902) 000-0000" id="cp" /></div>
                  </div>
                  <div className="fg"><label>Subject</label><select id="cs"><option value="">Select a topic…</option><option>Book an Appointment</option><option>General Enquiry</option><option>Insurance Question</option><option>Emergency Care</option><option>Other</option></select></div>
                  <div className="fg"><label>Message</label><textarea placeholder="How can we help you?" id="cm" ref={cmRef}></textarea></div>
                  <button className="btn-p" onClick={subContact} style={{ width: '100%', justifyContent: 'center' }}>Send Message →</button>
                </div>
              ) : (
                <div className="fsuc" id="csuc" style={{ display: 'block' }}>
                  <div className="si">✅</div><h4>Message Sent!</h4><p>Thank you! We&apos;ll get back to you within one business day.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
