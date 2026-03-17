'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useModal } from '@/components/ModalContext';

export default function AboutPage() {
  const { openModal } = useModal();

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
      <section id="about" style={{ padding: '7rem 0' }}>
        <div className="wrap">
          <div className="about-grid">
            <div className="about-imgs fu">
              <div className="img-main" style={{ position: 'relative', height: '400px' }}>
                <Image src="https://www.porterslakedental.com/files/images/hero.jpg?v=4" alt="Porters Lake Dental Centre exterior" fill style={{ objectFit: 'cover' }} referrerPolicy="no-referrer" />
              </div>
              <div className="img-sec" style={{ position: 'relative', height: '200px' }}>
                <Image src="https://www.porterslakedental.com/files/images/dental-chair.webp" alt="Modern dental treatment room" fill style={{ objectFit: 'cover' }} referrerPolicy="no-referrer" />
              </div>
              <div className="img-sec" style={{ position: 'relative', height: '200px' }}>
                <Image src="https://www.porterslakedental.com/files/images/block-background-3.jpg" alt="Porters Lake aerial view" fill style={{ objectFit: 'cover' }} referrerPolicy="no-referrer" />
                <div className="fstat">
                  <div className="fn">25+</div>
                  <div className="fl">Years of community care</div>
                </div>
              </div>
            </div>

            <div className="fu d1">
              <div className="eyebrow">Our Story</div>
              <h2>All the effort<br />is <em>ours.</em></h2>
              <div className="divider"></div>
              <p className="sub">For over 25 years, our locally owned and operated practice has proudly served the Porters Lake community. We&apos;re committed to high-quality, personalized dental care in a welcoming environment.</p>
              <p className="sub" style={{ marginTop: '.9rem' }}>Our experienced team offers everything from routine hygiene and emergencies to advanced, high-tech procedures. At Porters Lake Dental Centre, you&apos;re not just a patient &mdash; you&apos;re part of our community.</p>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
                <Link href="/become-a-patient" className="btn-p">Become a Patient</Link>
                <Link href="/team" className="btn-g">Meet Our Team →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
