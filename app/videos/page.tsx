'use client'
import React, { useState } from 'react';
import { Play, Search, Filter } from 'lucide-react';
import Image from 'next/image';

export default function VideosPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Tooth Decay',
    'Cusp Fractures',
    'Missing Teeth',
    'Dental Implants',
    'Cosmetic Procedures',
    'Periodontal Disease',
    'Wisdom Teeth',
    'Preventative',
    'Patient Health and Safety'
  ];

  const videos = [
    {
      title: "Understanding Tooth Decay",
      category: "Tooth Decay",
      duration: "2:45",
      thumbnail: "https://picsum.photos/seed/decay1/800/450",
      description: "How cavities form and what you can do to prevent them."
    },
    {
      title: "The Filling Process",
      category: "Tooth Decay",
      duration: "3:10",
      thumbnail: "https://picsum.photos/seed/decay2/800/450",
      description: "A step-by-step guide to how we restore teeth damaged by decay."
    },
    {
      title: "Cracked Tooth Syndrome",
      category: "Cusp Fractures",
      duration: "2:20",
      thumbnail: "https://picsum.photos/seed/fracture1/800/450",
      description: "Identifying and treating small cracks before they become big problems."
    },
    {
      title: "Dental Crowns Explained",
      category: "Cusp Fractures",
      duration: "3:50",
      thumbnail: "https://picsum.photos/seed/crown1/800/450",
      description: "How crowns protect and strengthen fractured or weakened teeth."
    },
    {
      title: "Options for Missing Teeth",
      category: "Missing Teeth",
      duration: "4:15",
      thumbnail: "https://picsum.photos/seed/missing1/800/450",
      description: "Comparing bridges, dentures, and implants to restore your smile."
    },
    {
      title: "What are Dental Implants?",
      category: "Dental Implants",
      duration: "3:30",
      thumbnail: "https://picsum.photos/seed/implants1/800/450",
      description: "The modern gold standard for replacing missing teeth permanently."
    },
    {
      title: "The Implant Procedure",
      category: "Dental Implants",
      duration: "5:10",
      thumbnail: "https://picsum.photos/seed/implants2/800/450",
      description: "A detailed look at the surgical and restorative phases of implants."
    },
    {
      title: "Teeth Whitening Tips",
      category: "Cosmetic Procedures",
      duration: "2:15",
      thumbnail: "https://picsum.photos/seed/cosmetic1/800/450",
      description: "How to safely achieve a brighter, whiter smile."
    },
    {
      title: "Porcelain Veneers",
      category: "Cosmetic Procedures",
      duration: "4:45",
      thumbnail: "https://picsum.photos/seed/cosmetic2/800/450",
      description: "Transforming your smile with custom-made porcelain shells."
    },
    {
      title: "Gingivitis vs Periodontitis",
      category: "Periodontal Disease",
      duration: "3:55",
      thumbnail: "https://picsum.photos/seed/gum1/800/450",
      description: "Understanding the stages of gum disease and how to treat them."
    },
    {
      title: "Scaling and Root Planing",
      category: "Periodontal Disease",
      duration: "3:20",
      thumbnail: "https://picsum.photos/seed/gum2/800/450",
      description: "The deep cleaning process used to treat advanced gum disease."
    },
    {
      title: "Wisdom Teeth Removal",
      category: "Wisdom Teeth",
      duration: "2:50",
      thumbnail: "https://picsum.photos/seed/wisdom1/800/450",
      description: "Why wisdom teeth are often removed and what the recovery is like."
    },
    {
      title: "Professional Cleanings",
      category: "Preventative",
      duration: "2:40",
      thumbnail: "https://picsum.photos/seed/prevent1/800/450",
      description: "What happens during your regular dental hygiene appointment."
    },
    {
      title: "Our Sterilization Standards",
      category: "Patient Health and Safety",
      duration: "3:15",
      thumbnail: "https://picsum.photos/seed/safety1/800/450",
      description: "How we ensure a clean and safe environment for every patient."
    }
  ];

  const filteredVideos = activeCategory === 'All' 
    ? videos 
    : videos.filter(v => v.category === activeCategory);

  return (
    <div className="page-fade">
      {/* HERO */}
      <section style={{ padding: '8rem 0 4rem 0', background: 'var(--surface)', position: 'relative', overflow: 'hidden' }}>
        <div className="bg-orbs">
          <div className="orb o1"></div>
          <div className="orb o2"></div>
        </div>
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <div className="fu d1" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <div className="eyebrow">Patient Education</div>
            <h1 style={{ marginBottom: '1.5rem' }}>Dental <em>Videos</em></h1>
            <p className="sub" style={{ margin: '0 auto', fontSize: '1.1rem' }}>
              Explore our library of educational videos to learn more about dental procedures, oral health maintenance, and patient safety.
            </p>
          </div>
        </div>
      </section>

      {/* FILTERS */}
      <section style={{ padding: '2rem 0', borderBottom: '1px solid var(--glass-b)', background: 'var(--surface)' }}>
        <div className="wrap">
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.6rem 1.2rem',
                  borderRadius: '100px',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  transition: 'all 0.3s ease',
                  background: activeCategory === cat ? 'var(--teal)' : 'var(--glass)',
                  color: activeCategory === cat ? 'white' : 'var(--muted)',
                  border: `1px solid ${activeCategory === cat ? 'var(--teal)' : 'var(--glass-b)'}`,
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO GRID */}
      <section style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <div className="why-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))' }}>
            {filteredVideos.map((vid, i) => (
              <div key={i} className={`fu d${(i % 3) + 1}`} style={{ 
                background: 'var(--surface)', 
                borderRadius: '24px', 
                overflow: 'hidden', 
                border: '1px solid var(--glass-b)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                if (document.documentElement.getAttribute('data-theme') === 'dark') {
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(77,184,184,0.15)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.03)';
              }}
              >
                <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
                  <Image 
                    src={vid.thumbnail} 
                    alt={vid.title} 
                    fill
                    style={{ objectFit: 'cover' }} 
                    referrerPolicy="no-referrer"
                  />
                  <div style={{ 
                    position: 'absolute', 
                    inset: 0, 
                    background: 'rgba(0,0,0,0.2)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}>
                    <div className="play-btn-circle" style={{ 
                      width: '60px', 
                      height: '60px', 
                      borderRadius: '50%', 
                      background: 'rgba(255,255,255,0.95)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color: 'var(--blue)',
                      boxShadow: '0 0 20px rgba(0,0,0,0.2)',
                      transition: 'transform 0.3s ease'
                    }}>
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>
                  <div style={{ 
                    position: 'absolute', 
                    bottom: '10px', 
                    right: '10px', 
                    background: 'rgba(0,0,0,0.7)', 
                    color: 'white', 
                    padding: '2px 8px', 
                    borderRadius: '4px', 
                    fontSize: '0.75rem' 
                  }}>
                    {vid.duration}
                  </div>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--teal)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
                    {vid.category}
                  </div>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--heading)', marginBottom: '0.5rem' }}>{vid.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.6 }}>{vid.description}</p>
                </div>
              </div>
            ))}
          </div>
          {filteredVideos.length === 0 && (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--muted)' }}>
              No videos found in this category.
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 0', background: 'var(--blue)', color: 'white', position: 'relative', overflow: 'hidden' }}>
        <div className="bg-orbs">
          <div className="orb o1" style={{ opacity: 0.2 }}></div>
          <div className="orb o3" style={{ opacity: 0.1 }}></div>
        </div>
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <div className="fu d1" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ maxWidth: '600px' }}>
              <h2 style={{ color: 'white', marginBottom: '1rem' }}>Have more <em>questions?</em></h2>
              <p style={{ opacity: 0.9, fontSize: '1.1rem' }}>
                Our team is here to help. If you didn&apos;t find what you were looking for in our videos, feel free to contact us directly.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="/contact" className="btn-p" style={{ background: 'white', color: 'var(--blue)', border: 'none' }}>Contact Us</a>
              <a href="tel:9028274746" className="btn-g" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.1)' }}>Call Now</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
