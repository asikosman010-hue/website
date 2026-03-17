'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function ServicesPage() {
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

  return (
    <div style={{ paddingTop: '80px' }}>
      <section id="services" style={{ padding: '7rem 0' }}>
        <div className="wrap">
          <div className="svc-head fu">
            <div className="eyebrow">What We Offer</div>
            <h2>Every dental service<br />a family could <em>need.</em></h2>
            <p className="sub">Comprehensive care from routine cleanings to advanced procedures — delivered with genuine kindness.</p>
          </div>
          <div className="svc-grid">
            <Link href="/services/cosmetic-dentistry" className="svc-card fu"><div className="svc-icon ic-b">✨</div><h3>Cosmetic Dentistry</h3><p>Whitening, veneers, bonding, and smile makeovers to give you confidence you deserve.</p><div className="carr">Learn more →</div></Link>
            <Link href="/services/dental-hygiene" className="svc-card fu d1"><div className="svc-icon ic-t">🛡️</div><h3>Dental Hygiene</h3><p>Preventive cleanings, scaling, and oral health education to keep your smile healthy long-term.</p><div className="carr">Learn more →</div></Link>
            <Link href="/services/dental-implants" className="svc-card fu d2"><div className="svc-icon ic-p">🔩</div><h3>Dental Implants</h3><p>State-of-the-art implants that look, feel, and function just like your natural teeth — permanently.</p><div className="carr">Learn more →</div></Link>
            <Link href="/services/family-dentistry" className="svc-card fu"><div className="svc-icon ic-b">👨‍👩‍👧</div><h3>Family Dentistry</h3><p>Gentle, compassionate care for every member of your family, from toddlers to grandparents.</p><div className="carr">Learn more →</div></Link>
            <Link href="/services/restorative-care" className="svc-card fu d1"><div className="svc-icon ic-t">🔧</div><h3>Restorative Dentistry</h3><p>Fillings, crowns, bridges, and dentures to restore your smile&apos;s function and appearance.</p><div className="carr">Learn more →</div></Link>
            <Link href="/services/sedation-dentistry" className="svc-card fu d2"><div className="svc-icon ic-p">💤</div><h3>Sedation Dentistry</h3><p>Anxiety-free treatment with safe, effective sedation options for a comfortable experience.</p><div className="carr">Learn more →</div></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
