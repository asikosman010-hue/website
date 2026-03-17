'use client'
import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Trees, Sun, Moon } from 'lucide-react';
import { ModalContext } from './ModalContext';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobMenuOpen, setIsMobMenuOpen] = useState(false);
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [apptSuccess, setApptSuccess] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [confirmDetails, setConfirmDetails] = useState<any>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const mfnRef = useRef<HTMLInputElement>(null);
  const mlnRef = useRef<HTMLInputElement>(null);
  const memRef = useRef<HTMLInputElement>(null);
  const mphRef = useRef<HTMLInputElement>(null);
  const msvRef = useRef<HTMLSelectElement>(null);
  const mdtRef = useRef<HTMLInputElement>(null);
  const mtmRef = useRef<HTMLSelectElement>(null);
  const mnpRef = useRef<HTMLSelectElement>(null);
  const mntRef = useRef<HTMLTextAreaElement>(null);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    const handleScroll = () => {
      setIsNavScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);

    // Theme initialization
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTimeout(() => setTheme(savedTheme), 0);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const tmr = React.useMemo(() => {
    if (!mounted) return '';
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }, [mounted]);

  // Handle mobile menu close on navigation during render to avoid cascading renders
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMobMenuOpen(false);
  }

  const openModal = () => { setIsModalOpen(true); document.body.style.overflow = 'hidden'; };
  const closeModal = () => { setIsModalOpen(false); document.body.style.overflow = ''; setApptSuccess(false); setIsConfirmDialogOpen(false); };
  const toggleMob = () => setIsMobMenuOpen(!isMobMenuOpen);
  const closeMob = () => setIsMobMenuOpen(false);
  const handleOv = (e: any) => { if (e.target.id === 'ov') closeModal(); };
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const subAppt = () => {
    const fn = mfnRef.current?.value;
    const ln = mlnRef.current?.value;
    const em = memRef.current?.value;
    const ph = mphRef.current?.value;
    const sv = msvRef.current?.value;
    const dt = mdtRef.current?.value;
    const tm = mtmRef.current?.value;
    const np = mnpRef.current?.value;
    const nt = mntRef.current?.value;

    if (!fn || !ln || !em || !ph) {
      alert('Please fill out all required fields (Name, Email, Phone).');
      return;
    }

    setConfirmDetails({
      name: `${fn} ${ln}`,
      email: em,
      phone: ph,
      service: sv || 'Not specified',
      date: dt || 'Not specified',
      time: tm || 'Any time',
      patientType: np,
      notes: nt || 'None'
    });
    setIsConfirmDialogOpen(true);
  };

  const confirmAppt = () => {
    setIsConfirmDialogOpen(false);
    setApptSuccess(true);
  };

  const cancelConfirm = () => {
    setIsConfirmDialogOpen(false);
  };

  return (
    <ModalContext.Provider value={{ openModal }}>
      <div className="bg-orbs">
        <div className="orb o1"></div>
        <div className="orb o2"></div>
        <div className="orb o3"></div>
      </div>

      {/* NOTICE */}
      <div className="notice">
        <strong>Friendly reminder:</strong> We are not affiliated with any hygiene-only practice. We continue to provide <Link href="/services">full hygiene &amp; dental care</Link> at 5141 Trunk #7.
      </div>

      {/* NAV */}
      <nav id="nav" className={isNavScrolled ? 'scrolled' : ''}>
        <Link href="/" className="nav-logo">
          <Image 
            className="logo-img" 
            src="https://www.porterslakedental.com/sites/www.porterslakedental.com/files/logo.png" 
            alt="Porters Lake Dental Logo" 
            width={180} 
            height={45}
            style={{ objectFit: 'contain', height: 'auto', width: 'auto', maxHeight: '40px' }}
            referrerPolicy="no-referrer"
          />
        </Link>
        <ul className="nav-links">
          <li><Link href="/about">About</Link></li>
          <li><Link href="/become-a-patient">Become a Patient</Link></li>
          <li className="has-dd">
            <Link href="/services">Services ▾</Link>
            <div className="dd">
              <Link href="/services">All Services</Link>
              <Link href="/services/cosmetic-dentistry">Cosmetic Dentistry</Link>
              <Link href="/services/dental-appliances">Dental Appliances</Link>
              <Link href="/services/dental-hygiene">Dental Hygiene</Link>
              <Link href="/services/dental-implants">Dental Implants</Link>
              <Link href="/services/family-dentistry">Family Dentistry</Link>
              <Link href="/services/sedation-dentistry">Sedation Dentistry</Link>
              <Link href="/services/restorative-dentistry">Restorative Dentistry</Link>
            </div>
          </li>
          <li className="has-dd">
            <Link href="/team">Team ▾</Link>
            <div className="dd">
              <Link href="/team">Meet Our Team</Link>
              <Link href="/team/dr-jessica-sanford">Dr. Jessica Sanford</Link>
              <Link href="/team/dr-erhan-tatlidil">Dr. Erhan Tatlidil</Link>
              <Link href="/team/dr-sam-flynn">Dr. Sam Flynn</Link>
            </div>
          </li>
          <li><Link href="/videos">Videos</Link></li>
          <li><Link href="/reviews">Reviews</Link></li>
          <li><Link href="/contact">Contact</Link></li>
          <li style={{ marginLeft: '0.5rem' }}>
            <button 
              onClick={toggleTheme} 
              className="theme-toggle" 
              aria-label="Toggle Theme"
              style={{ 
                background: 'var(--glass)', 
                border: '1px solid var(--glass-b)', 
                borderRadius: '50%', 
                width: '36px', 
                height: '36px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--blue)',
                transition: 'all 0.2s',
                opacity: mounted ? 1 : 0
              }}
            >
              {!mounted ? null : theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </li>
          <li><a href="#" className="btn-nav" onClick={(e) => { e.preventDefault(); openModal(); }}>Book Appointment</a></li>
        </ul>
        <a href="tel:9028274746" className="nav-phone">☎ (902) 827-4746</a>
        <button className="hamburger" id="ham" onClick={toggleMob} aria-label="Menu">
          <span></span><span></span><span></span>
        </button>

        {/* MOBILE MENU */}
        <div className="mob" id="mob" style={{ display: isMobMenuOpen ? 'flex' : 'none' }}>
          <Link href="/about" onClick={closeMob}>About</Link>
          <Link href="/become-a-patient" onClick={closeMob}>Become a Patient</Link>
          <div className="mob-sec">Services</div>
          <Link href="/services" onClick={closeMob}>All Services</Link>
          <Link href="/services/cosmetic-dentistry" onClick={closeMob}>Cosmetic Dentistry</Link>
          <Link href="/services/dental-hygiene" onClick={closeMob}>Dental Hygiene</Link>
          <Link href="/services/dental-implants" onClick={closeMob}>Dental Implants</Link>
          <Link href="/services/family-dentistry" onClick={closeMob}>Family Dentistry</Link>
          <div className="mob-sec">Team</div>
          <Link href="/team/dr-jessica-sanford" onClick={closeMob}>Dr. Jessica Sanford</Link>
          <Link href="/team/dr-erhan-tatlidil" onClick={closeMob}>Dr. Erhan Tatlidil</Link>
          <Link href="/team/dr-sam-flynn" onClick={closeMob}>Dr. Sam Flynn</Link>
          <Link href="/videos" onClick={closeMob}>Videos</Link>
          <div className="mob-sec">More</div>
          <Link href="/reviews" onClick={closeMob}>Reviews</Link>
          <Link href="/contact" onClick={closeMob}>Contact</Link>
          <div style={{ padding: '0.65rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '1rem', color: 'var(--text)' }}>Theme</span>
            <button 
              onClick={toggleTheme} 
              className="theme-toggle" 
              aria-label="Toggle Theme"
              style={{ 
                background: 'var(--glass)', 
                border: '1px solid var(--glass-b)', 
                borderRadius: '50%', 
                width: '40px', 
                height: '40px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--blue)',
                transition: 'all 0.2s',
                opacity: mounted ? 1 : 0
              }}
            >
              {!mounted ? null : theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
          <a href="tel:9028274746" style={{ color: 'var(--teal)' }} onClick={closeMob}>☎ (902) 827-4746</a>
          <br />
          <button className="btn-p" onClick={() => { openModal(); closeMob(); }} style={{ width: '100%', justifyContent: 'center' }}>Book an Appointment</button>
        </div>
      </nav>

      <main>{children}</main>

      {/* FOOTER */}
      <footer className="foot">
        <div className="wrap">
          <div className="foot-grid">
            <div className="fbrand">
              <Link href="/">
                <Image 
                  src="https://www.porterslakedental.com/sites/www.porterslakedental.com/files/logo.png" 
                  alt="Porters Lake Dental Logo" 
                  width={150} 
                  height={38}
                  style={{ objectFit: 'contain', height: 'auto', width: 'auto', maxHeight: '32px' }}
                  referrerPolicy="no-referrer"
                />
              </Link>
              <p>Serving the Porters Lake community with compassionate, comprehensive dental care for over 25 years.</p>
            </div>
            <div className="fcol"><h4>Services</h4><ul><li><Link href="/services/cosmetic-dentistry">Cosmetic Dentistry</Link></li><li><Link href="/services/dental-hygiene">Dental Hygiene</Link></li><li><Link href="/services/dental-implants">Dental Implants</Link></li><li><Link href="/services/family-dentistry">Family Dentistry</Link></li><li><Link href="/services/restorative-dentistry">Restorative Care</Link></li><li><Link href="/services/sedation-dentistry">Sedation Dentistry</Link></li></ul></div>
            <div className="fcol"><h4>Practice</h4><ul><li><Link href="/about">About Us</Link></li><li><Link href="/team">Our Team</Link></li><li><Link href="/reviews">Reviews</Link></li><li><a href="#" onClick={(e) => { e.preventDefault(); openModal(); }}>New Patients</a></li><li><Link href="/contact">Contact</Link></li></ul></div>
            <div className="fcol"><h4>Contact</h4><ul><li><a href="tel:9028274746">(902) 827-4746</a></li><li><a href="mailto:dentist@bellaliant.com">dentist@bellaliant.com</a></li><li><Link href="/contact">5141 Trunk #7, Porters Lake NS</Link></li></ul></div>
          </div>
          <div className="fbot">
            <p>&copy; 2024 Porters Lake Dental Centre. All rights reserved. Photographs are used for illustrative purposes only; persons depicted are models.</p>
            <div style={{ display: 'flex', gap: '1.5rem' }}><a href="#">Privacy Policy</a><a href="#">Sitemap</a></div>
          </div>
        </div>
      </footer>

      {/* APPOINTMENT MODAL */}
      <div className={`overlay ${isModalOpen ? 'open' : ''}`} id="ov" onClick={handleOv}>
        <div className="modal">
          <div className="mtop">
            <div><h3>Book an Appointment</h3><p className="msub">We&apos;ll confirm within 1 business day.</p></div>
            <button className="mx" onClick={closeModal}>✕</button>
          </div>
          {!apptSuccess ? (
            isConfirmDialogOpen ? (
              <div className="confirm-dialog">
                <h4 style={{ color: 'var(--heading)', fontSize: '1.1rem', marginBottom: '1rem' }}>Review Your Details</h4>
                <div className="confirm-details" style={{ background: 'var(--surface)', borderRadius: '12px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', border: '1px solid var(--glass-b)' }}>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text)' }}><strong style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>Name:</strong> {confirmDetails?.name}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text)' }}><strong style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>Email:</strong> {confirmDetails?.email}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text)' }}><strong style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>Phone:</strong> {confirmDetails?.phone}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text)' }}><strong style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>Service:</strong> {confirmDetails?.service}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text)' }}><strong style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>Date:</strong> {confirmDetails?.date}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text)' }}><strong style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>Time:</strong> {confirmDetails?.time}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text)' }}><strong style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>Patient Type:</strong> {confirmDetails?.patientType}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text)' }}><strong style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>Notes:</strong> {confirmDetails?.notes}</p>
                </div>
                <div className="confirm-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button className="btn-g" onClick={cancelConfirm} style={{ flex: 1, justifyContent: 'center' }}>Edit</button>
                  <button className="btn-p" onClick={confirmAppt} style={{ flex: 1, justifyContent: 'center' }}>Confirm</button>
                </div>
              </div>
            ) : (
              <div id="mform">
                <div className="fr"><div className="fg"><label>First Name</label><input type="text" placeholder="Jane" id="mfn" ref={mfnRef} /></div><div className="fg"><label>Last Name</label><input type="text" placeholder="Smith" id="mln" ref={mlnRef} /></div></div>
                <div className="fr"><div className="fg"><label>Email</label><input type="email" placeholder="jane@email.com" id="mem" ref={memRef} /></div><div className="fg"><label>Phone</label><input type="tel" placeholder="(902) 000-0000" id="mph" ref={mphRef} /></div></div>
                <div className="fg"><label>Preferred Service</label><select id="msv" ref={msvRef}><option value="">Select a service…</option><option>General Check-up &amp; Cleaning</option><option>Cosmetic Dentistry Consultation</option><option>Dental Implant Consultation</option><option>Family Dentistry</option><option>Restorative Dentistry</option><option>Sedation Dentistry</option><option>Emergency Appointment</option><option>Other</option></select></div>
                <div className="fr"><div className="fg"><label>Preferred Date</label><input type="date" id="mdt" min={tmr} defaultValue={tmr} ref={mdtRef} /></div><div className="fg"><label>Preferred Time</label><select id="mtm" ref={mtmRef}><option value="">Any time</option><option>Morning (8–11 am)</option><option>Midday (11 am–2 pm)</option><option>Afternoon (2–6 pm)</option></select></div></div>
                <div className="fg"><label>New or existing patient?</label><select id="mnp" ref={mnpRef}><option>Yes, I am a new patient</option><option>No, I am an existing patient</option></select></div>
                <div className="fg"><label>Additional Notes (optional)</label><textarea placeholder="Any concerns or special requirements…" id="mnt" ref={mntRef}></textarea></div>
                <button className="btn-p" onClick={subAppt} style={{ width: '100%', justifyContent: 'center', marginTop: '.4rem' }}>Request Appointment →</button>
              </div>
            )
          ) : (
            <div className="fsuc" id="msuc" style={{ display: 'block' }}>
              <div className="si">🎉</div>
              <h4 style={{ color: 'var(--blue)', fontSize: '1.2rem', marginBottom: '.4rem' }}>Appointment Requested!</h4>
              <p>Our team will confirm your appointment within 1 business day. We look forward to seeing you!</p>
              <br />
              <a href="tel:9028274746" className="btn-g" style={{ display: 'inline-flex' }}>Urgent? Call (902) 827-4746</a>
            </div>
          )}
        </div>
      </div>

      {/* SCROLL TO TOP BUTTON */}
      <button
        className={`scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </ModalContext.Provider>
  );
}