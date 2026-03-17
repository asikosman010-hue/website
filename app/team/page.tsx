'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function TeamPage() {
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
      <section id="team" style={{ padding: '7rem 0' }}>
        <div className="wrap">
          <div className="fu">
            <div className="eyebrow">The People Behind Your Smile</div>
            <h2>Meet our <em>team.</em></h2>
            <div className="divider"></div>
            <p className="sub">Our dentists, hygienists, and staff are trained and experienced in offering high-quality dental care — and valued for their friendly, down-to-earth approach.</p>
          </div>
          <div className="team-grid">
            <Link href="/team/dr-jessica-sanford" className="team-card fu" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="tphoto">
                <Image src="https://www.porterslakedental.com/sites/www.porterslakedental.com/files/styles/webp/public/images/dr-sanford_0.jpg.webp?itok=fEHqj_V6" alt="Dr. Jessica Sanford" width={400} height={500} referrerPolicy="no-referrer" />
              </div>
              <div className="tinfo">
                <h3>Dr. Jessica Sanford</h3>
                <div className="trole">Principal Dentist</div>
                <p>Dr. Sanford brings warmth and expertise to every patient visit. She specialises in cosmetic and comprehensive family dentistry.</p>
              </div>
            </Link>
            <Link href="/team/dr-erhan-tatlidil" className="team-card fu d1" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="tphoto">
                <Image src="https://www.porterslakedental.com/sites/www.porterslakedental.com/files/styles/webp/public/images/dr-erhan-tatlidil.jpg.webp?itok=1MfMueYL" alt="Dr. Erhan Tatlidil" width={400} height={500} referrerPolicy="no-referrer" />
              </div>
              <div className="tinfo">
                <h3>Dr. Erhan Tatlidil</h3>
                <div className="trole">Associate Dentist</div>
                <p>Dr. Tatlidil is passionate about restorative care and helping patients achieve optimal dental health for a lifetime.</p>
              </div>
            </Link>
            <Link href="/team/dr-sam-flynn" className="team-card fu d2" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="tphoto">
                <Image src="https://www.porterslakedental.com/sites/www.porterslakedental.com/files/styles/webp/public/images/dr-sam-flynn.webp?itok=V-MMFOI5" alt="Dr. Sam Flynn" width={400} height={500} referrerPolicy="no-referrer" />
              </div>
              <div className="tinfo">
                <h3>Dr. Sam Flynn</h3>
                <div className="trole">Associate Dentist</div>
                <p>Dr. Flynn specialises in sedation dentistry and dental implants, ensuring a comfortable experience for every patient.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
