'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { useModal } from '@/components/ModalContext';

export default function BecomeAPatientPage() {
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
      <section id="become-a-patient" style={{ padding: '7rem 0', backgroundColor: 'var(--surface)' }}>
        <div className="wrap">
          <div className="fu d1" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
            <div className="eyebrow">Become a Patient</div>
            <h2>We’re always accepting <em>new patients</em></h2>
            <div className="divider" style={{ margin: '1.5rem auto' }}></div>
            <p className="sub" style={{ fontSize: '1.1rem' }}>
              We would be proud to show you and your family how uncomplicated professional dental care can be. Whether you’re from Porters Lake or farther away, you’ll appreciate our relaxing clinic, warm approach, and experienced people.
            </p>
          </div>
          
          <div className="fu d2" style={{ marginBottom: '5rem', borderRadius: '24px', overflow: 'hidden', position: 'relative', height: '400px' }}>
            <Image src="https://www.porterslakedental.com/files/images/block-background-3.jpg" alt="Porters Lake" fill style={{ objectFit: 'cover' }} referrerPolicy="no-referrer" />
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', backgroundColor: 'var(--nav-bg)', padding: '0.5rem 1rem', borderRadius: '8px', color: 'var(--heading)', fontWeight: 500, backdropFilter: 'blur(4px)' }}>
              Porters Lake
            </div>
          </div>

          <div className="about-grid" style={{ alignItems: 'start' }}>
            <div className="fu d3">
              <h3 style={{ fontSize: '2rem', color: 'var(--text)', fontWeight: 500, marginBottom: '2rem', lineHeight: 1.2 }}>Discover why patients choose<br /><em>Porters Lake Dental Centre</em></h3>
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'var(--text-muted)', fontSize: '1.05rem' }}><span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.2rem' }}>✓</span> Comprehensive family dental care</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'var(--text-muted)', fontSize: '1.05rem' }}><span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.2rem' }}>✓</span> A charming clinic in a beautiful setting</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'var(--text-muted)', fontSize: '1.05rem' }}><span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.2rem' }}>✓</span> Friendly, warm, experienced team</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'var(--text-muted)', fontSize: '1.05rem' }}><span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.2rem' }}>✓</span> Easy insurance and payment options</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'var(--text-muted)', fontSize: '1.05rem' }}><span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.2rem' }}>✓</span> Service in both English and French</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'var(--text-muted)', fontSize: '1.05rem' }}><span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.2rem' }}>✓</span> Sedation options to help you relax</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'var(--text-muted)', fontSize: '1.05rem' }}><span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.2rem' }}>✓</span> Unique services like implants and restorations</li>
              </ul>
            </div>

            <div className="fu d4" style={{ padding: '3rem', backgroundColor: 'var(--surface)', borderRadius: '24px', border: '1px solid var(--glass-b)' }}>
              <h4 style={{ color: 'var(--text)', fontSize: '1.8rem', marginBottom: '1rem', fontWeight: 500 }}>Here’s how to get started!</h4>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: 1.6, fontSize: '1.1rem' }}>To make an appointment simply call us at <a href="tel:9028274746" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>(902) 827-4746</a> or book online.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button className="btn-p" onClick={openModal} style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>Book Appointment Online</button>
                <a href="tel:9028274746" className="btn-g" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>Call (902) 827-4746</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
