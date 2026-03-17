'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { Facebook, Instagram, MapPin } from 'lucide-react';
import { useModal } from '@/components/ModalContext';

export default function Page() {
  const { openModal } = useModal();
  const [contactSuccess, setContactSuccess] = useState(false);

  // Carousel ref
  const carouselRef = useRef<HTMLDivElement>(null);

  // Form refs
  const cnRef = useRef<HTMLInputElement>(null);
  const ceRef = useRef<HTMLInputElement>(null);
  const cmRef = useRef<HTMLTextAreaElement>(null);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    // Scroll animations
    const io = new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('vis');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fu').forEach(el => io.observe(el));

    // Auto-scroll carousel
    const carouselInterval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          carouselRef.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
      }
    }, 5000);
    
    return () => {
      io.disconnect();
      clearInterval(carouselInterval);
      clearTimeout(timer);
    };
  }, []);

  const { isOpenNow, todayDay } = React.useMemo(() => {
    if (!mounted) return { isOpenNow: false, todayDay: -1 };
    // Live hours logic
    const hrs: Record<number, [number, number]> = { 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 17], 5: [8, 15] };
    const now = new Date();
    const d = now.getDay();
    const h = now.getHours() + now.getMinutes() / 60;
    const open = hrs[d] && h >= hrs[d][0] && h < hrs[d][1];
    return { isOpenNow: !!open, todayDay: d };
  }, [mounted]);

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

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = dir === 'left' ? -320 : 320;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const REVIEWS = [
    { initials: "SK", name: "Sarah K.", text: "I've been a patient for years and the whole team is incredible. They genuinely care about your comfort. Best dental experience I've ever had — highly recommend!" },
    { initials: "ML", name: "Michael L.", text: "Dr. Sanford is fantastic with my kids. They used to be terrified of the dentist — not anymore. The office is beautiful and everyone is so genuinely kind." },
    { initials: "TR", name: "Tracy R.", text: "Super professional, gentle, and efficient. Insurance billing was handled seamlessly with no stress. Highly recommended to anyone in the Porters Lake area!" },
    { initials: "JD", name: "John D.", text: "I had a dental emergency and they fit me in immediately. The care was top-notch and they explained everything clearly before proceeding." },
    { initials: "AM", name: "Amanda M.", text: "Beautiful, modern clinic with state-of-the-art equipment. The hygienists are incredibly thorough but gentle. 5 stars all the way." },
    { initials: "RB", name: "Robert B.", text: "Finally found a dentist I trust. The staff is welcoming, and Dr. Sanford takes the time to answer all my questions without rushing." }
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-video-wrap">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="hero-video-el"
            poster="https://www.porterslakedental.com/files/images/hero.jpg?v=4"
            src="https://cdn.coverr.co/videos/preview/720p/coverr-dentist-checking-teeth-2644.mp4"
          >
            Your browser does not support the video tag.
          </video>
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-inner">
          <div>
            <div className="badge"><span className="bdot"></span>Accepting New Patients</div>
            <h1>We make <em>excellent</em><br />oral health easy.</h1>
            <p className="hero-sub">Modern, comprehensive, accessible family dentistry in Porters Lake — serving our community for over 25 years.</p>
            <div className="hero-btns">
              <button className="btn-p" onClick={openModal}>📅 Book an Appointment</button>
              <a href="#services" className="btn-g">Explore Services →</a>
            </div>
            
            <div className="hero-socials fu d2">
              <a href="https://www.facebook.com/porterslakedental" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/porterslakedental/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://www.google.com/maps/place/Porters+Lake+Dental/@44.7452202,-63.2877702,17z/data=!3m1!4b1!4m6!3m5!1s0x4b5a399cffffffff:0xfa0a4b5639d4b9a6!8m2!3d44.7452202!4d-63.2877702!16s%2Fg%2F1tgc92z_?entry=ttu&g_ep=EgoyMDI2MDMxMS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Google Maps">
                <MapPin size={20} />
              </a>
            </div>

            <div className="hero-stats">
              <div><div className="sn">25+</div><div className="sl">Years of Care</div></div>
              <div><div className="sn">3</div><div className="sl">Expert Dentists</div></div>
              <div><div className="sn">7</div><div className="sl">Services</div></div>
            </div>
          </div>

          {/* HOURS CARD */}
          <div className="hcard">
            <div id="spill" className={`spill ${isOpenNow ? 'op' : 'cl'}`}>
              <span className={`sd ${isOpenNow ? 'sd-op' : 'sd-cl'}`} id="sdot"></span>
              <span id="stxt">{isOpenNow ? 'Open Now' : 'Currently Closed'}</span>
            </div>
            <div className="hw-lbl">Office Hours</div>
            <div className={`hw-row ${todayDay === 1 ? 'today-row' : ''}`} data-d="1"><span className="hw-day">Monday</span><span className="hw-time">8:00 am – 6:00 pm</span></div>
            <div className={`hw-row ${todayDay === 2 ? 'today-row' : ''}`} data-d="2"><span className="hw-day">Tuesday</span><span className="hw-time">8:00 am – 6:00 pm</span></div>
            <div className={`hw-row ${todayDay === 3 ? 'today-row' : ''}`} data-d="3"><span className="hw-day">Wednesday</span><span className="hw-time">8:00 am – 6:00 pm</span></div>
            <div className={`hw-row ${todayDay === 4 ? 'today-row' : ''}`} data-d="4"><span className="hw-day">Thursday</span><span className="hw-time">8:00 am – 5:00 pm</span></div>
            <div className={`hw-row ${todayDay === 5 ? 'today-row' : ''}`} data-d="5"><span className="hw-day">Friday</span><span className="hw-time">8:00 am – 3:00 pm</span></div>
            <div className={`hw-row ${todayDay === 6 ? 'today-row' : ''}`} data-d="6"><span className="hw-day">Saturday</span><span className="hw-time hw-cl">Closed</span></div>
            <div className={`hw-row ${todayDay === 0 ? 'today-row' : ''}`} data-d="0"><span className="hw-day">Sunday</span><span className="hw-time hw-cl">Closed</span></div>
            <hr className="cdiv" />
            <a href="tel:9028274746" className="btn-p" style={{ width: '100%', justifyContent: 'center' }}>☎ (902) 827-4746</a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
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
                <a href="#become-a-patient" className="btn-p">Become a Patient</a>
                <a href="#team" className="btn-g">Meet Our Team →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BECOME A PATIENT */}
      <section id="become-a-patient" style={{ padding: '7rem 0', backgroundColor: 'var(--surface)' }}>
        <div className="wrap">
          <div className="fu d1" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
            <div className="eyebrow">Become a Patient</div>
            <h2>We&apos;re always accepting <em>new patients</em></h2>
            <div className="divider" style={{ margin: '1.5rem auto' }}></div>
            <p className="sub" style={{ fontSize: '1.1rem' }}>
              We would be proud to show you and your family how uncomplicated professional dental care can be. Whether you&apos;re from Porters Lake or farther away, you&apos;ll appreciate our relaxing clinic, warm approach, and experienced people.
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

      {/* SERVICES */}
      <section id="services" style={{ padding: '7rem 0' }}>
        <div className="wrap">
          <div className="svc-head fu">
            <div className="eyebrow">What We Offer</div>
            <h2>Every dental service<br />a family could <em>need.</em></h2>
            <p className="sub">Comprehensive care from routine cleanings to advanced procedures — delivered with genuine kindness.</p>
          </div>
          <div className="svc-grid">
            <a href="#" className="svc-card fu"><div className="svc-icon ic-b">✨</div><h3>Cosmetic Dentistry</h3><p>Whitening, veneers, bonding, and smile makeovers to give you confidence you deserve.</p><div className="carr">Learn more →</div></a>
            <a href="#" className="svc-card fu d1"><div className="svc-icon ic-t">🛡️</div><h3>Dental Hygiene</h3><p>Preventive cleanings, scaling, and oral health education to keep your smile healthy long-term.</p><div className="carr">Learn more →</div></a>
            <a href="#" className="svc-card fu d2"><div className="svc-icon ic-p">🔩</div><h3>Dental Implants</h3><p>State-of-the-art implants that look, feel, and function just like your natural teeth — permanently.</p><div className="carr">Learn more →</div></a>
            <a href="#" className="svc-card fu"><div className="svc-icon ic-b">👨‍👩‍👧</div><h3>Family Dentistry</h3><p>Gentle, compassionate care for every member of your family, from toddlers to grandparents.</p><div className="carr">Learn more →</div></a>
            <a href="#" className="svc-card fu d1"><div className="svc-icon ic-t">🔧</div><h3>Restorative Dentistry</h3><p>Fillings, crowns, bridges, and dentures to restore your smile&apos;s function and appearance.</p><div className="carr">Learn more →</div></a>
            <a href="#" className="svc-card fu d2"><div className="svc-icon ic-p">💤</div><h3>Sedation Dentistry</h3><p>Anxiety-free treatment with safe, effective sedation options for a comfortable experience.</p><div className="carr">Learn more →</div></a>
          </div>
        </div>
      </section>

      {/* CHAIR BANNER */}
      <div className="chair-banner" style={{ position: 'relative' }}>
        <Image src="https://www.porterslakedental.com/files/images/dental-chair.webp" alt="Modern dental treatment room at Porters Lake Dental" fill style={{ objectFit: 'cover' }} referrerPolicy="no-referrer" />
        <div className="chair-inner">
          <div className="chair-content">
            <p className="eyebrow">State of the art</p>
            <h2>Modern equipment.<br /><em>Personal touch.</em></h2>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.8rem', flexWrap: 'wrap' }}>
              <button className="btn-p" onClick={openModal}>Book a Visit</button>
              <a href="#services" className="btn-g">See All Services →</a>
            </div>
          </div>
        </div>
      </div>

      {/* WHY US */}
      <section id="why" style={{ padding: '7rem 0' }}>
        <div className="wrap">
          <div className="fu" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="eyebrow">Why Choose Us</div>
            <h2>No wonder Porters Lake families<br />keep <em>coming back.</em></h2>
          </div>
          <div className="why-grid">
            <div className="why-card fu"><div className="wnum">01</div><h3>Beautiful, Calming Office</h3><p>Nestled amongst mature trees and designed with calming colours — warm, welcoming, and nothing like a typical dental office.</p><a href="#about">Discover more →</a></div>
            <div className="why-card fu d1"><div className="wnum">02</div><h3>Easy Insurance &amp; Payment</h3><p>Our dental insurance process is completely hassle-free, with every payment option you could need including direct billing to your insurer.</p><a href="#contact">Learn more →</a></div>
            <div className="why-card fu d2"><div className="wnum">03</div><h3>Comprehensive Family Care</h3><p>Everyone in the family receives exactly the care they need, with every procedure delivered with expertise and genuine kindness.</p><a href="#services">Our services →</a></div>
          </div>
        </div>
      </section>

      {/* AERIAL CTA */}
      <div className="aerial" style={{ position: 'relative' }}>
        <Image src="https://www.porterslakedental.com/files/images/block-background-3.jpg" alt="Porters Lake aerial view" fill style={{ objectFit: 'cover' }} referrerPolicy="no-referrer" />
        <div className="aerial-in">
          <div>
            <p className="eyebrow">Join Our Community</p>
            <h2>We&apos;re always accepting<br /><em>new patients.</em></h2>
            <p className="sub">Book your first appointment today. We make it easy — same-day callbacks and flexible scheduling.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn-p" onClick={openModal}>Book Your Appointment</button>
            <a href="tel:9028274746" className="btn-g">Call Us Now</a>
          </div>
        </div>
      </div>

      {/* TEAM */}
      <section id="team" style={{ padding: '7rem 0' }}>
        <div className="wrap">
          <div className="fu">
            <div className="eyebrow">The People Behind Your Smile</div>
            <h2>Meet our <em>team.</em></h2>
            <div className="divider"></div>
            <p className="sub">Our dentists, hygienists, and staff are trained and experienced in offering high-quality dental care — and valued for their friendly, down-to-earth approach.</p>
          </div>
          <div className="team-grid">
            <div className="team-card fu">
              <div className="tphoto" style={{ position: 'relative', height: '300px' }}>
                <Image src="https://www.porterslakedental.com/sites/www.porterslakedental.com/files/styles/webp/public/images/dr-sanford_0.jpg.webp?itok=fEHqj_V6" alt="Dr. Jessica Sanford" fill style={{ objectFit: 'cover' }} referrerPolicy="no-referrer" />
              </div>
              <div className="tinfo">
                <h3>Dr. Jessica Sanford</h3>
                <div className="trole">Principal Dentist</div>
                <p>Dr. Sanford brings warmth and expertise to every patient visit. She specialises in cosmetic and comprehensive family dentistry.</p>
              </div>
            </div>
            <div className="team-card fu d1">
              <div className="tphoto" style={{ position: 'relative', height: '300px' }}>
                <Image src="https://www.porterslakedental.com/sites/www.porterslakedental.com/files/styles/webp/public/images/dr-erhan-tatlidil.jpg.webp?itok=1MfMueYL" alt="Dr. Erhan Tatlidil" fill style={{ objectFit: 'cover' }} referrerPolicy="no-referrer" />
              </div>
              <div className="tinfo">
                <h3>Dr. Erhan Tatlidil</h3>
                <div className="trole">Associate Dentist</div>
                <p>Dr. Tatlidil is passionate about restorative care and helping patients achieve optimal dental health for a lifetime.</p>
              </div>
            </div>
            <div className="team-card fu d2">
              <div className="tphoto" style={{ position: 'relative', height: '300px' }}>
                <Image src="https://www.porterslakedental.com/sites/www.porterslakedental.com/files/styles/webp/public/images/dr-sam-flynn.webp?itok=V-MMFOI5" alt="Dr. Sam Flynn" fill style={{ objectFit: 'cover' }} referrerPolicy="no-referrer" />
              </div>
              <div className="tinfo">
                <h3>Dr. Sam Flynn</h3>
                <div className="trole">Associate Dentist</div>
                <p>Dr. Flynn specialises in sedation dentistry and dental implants, ensuring a comfortable experience for every patient.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" style={{ padding: '7rem 0' }}>
        <div className="wrap">
          <div className="rev-head fu">
            <div><div className="eyebrow">Patient Reviews</div><h2>What our patients<br />are <em>saying.</em></h2></div>
            <div className="rscore" style={{ textAlign: 'right' }}><div className="rn">5.0</div><div className="rs">★★★★★</div><div className="rl">Google Reviews</div></div>
          </div>
          <div className="rev-carousel-container fu d1">
            <div className="rev-grid" ref={carouselRef}>
              {REVIEWS.map((r, i) => (
                <div className="rev-card" key={i}>
                  <div className="rstars">★★★★★</div>
                  <p className="rtext">&ldquo;{r.text}&rdquo;</p>
                  <div className="rauthor">
                    <div className="rav">{r.initials}</div>
                    <div>
                      <div className="rname">{r.name}</div>
                      <div className="rdate">Google Review</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="carousel-nav">
              <button className="carousel-btn" onClick={() => scrollCarousel('left')} aria-label="Previous Review">←</button>
              <button className="carousel-btn" onClick={() => scrollCarousel('right')} aria-label="Next Review">→</button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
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
    </>
  );
}
