'use client';

import React, { useEffect, useRef } from 'react';
import { Facebook, Search, Star } from 'lucide-react';

export default function ReviewsPage() {
  const carouselRef = useRef<HTMLDivElement>(null);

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
    <div style={{ paddingTop: '80px' }}>
      {/* INTRO SECTION */}
      <section id="reviews-intro" style={{ padding: '7rem 0 4rem 0' }}>
        <div className="wrap">
          <div className="fu" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <div className="eyebrow">Patient Feedback</div>
            <h2>Reviews</h2>
            <div className="divider" style={{ margin: '1.5rem auto' }}></div>
            <p className="sub" style={{ fontSize: '1.1rem', maxWidth: '100%' }}>
              We appreciate all of our patients—and it means the world to us when our patients say they appreciate us, too! We make every effort to deliver quality dental care with kindness and professionalism, and comments like these confirm we&apos;re doing it right.
            </p>
          </div>
        </div>
      </section>

      {/* PLATFORMS SECTION */}
      <section id="review-platforms" style={{ padding: '0 0 7rem 0' }}>
        <div className="wrap">
          <div className="svc-grid">
            {/* Facebook */}
            <div className="svc-card fu">
              <div className="svc-icon ic-b" style={{ width: '42px', height: '42px', marginBottom: '0.8rem' }}>
                <Facebook size={20} color="var(--blue)" />
              </div>
              <h3>Facebook</h3>
              <p>Just go to our Facebook page, click &ldquo;Reviews&rdquo; at the top of the page, and let us know how we did.</p>
              <a href="https://www.facebook.com/PortersLakeDentalCentre/reviews" target="_blank" rel="noopener noreferrer" className="btn-p" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}>
                Visit our Facebook Page
              </a>
            </div>

            {/* Google */}
            <div className="svc-card fu d1">
              <div className="svc-icon ic-t" style={{ width: '42px', height: '42px', marginBottom: '0.8rem' }}>
                <Star size={20} color="var(--teal)" />
              </div>
              <h3>Google</h3>
              <p>Find our practice on Google, then click &ldquo;Google reviews&rdquo; and then &ldquo;Write a Review.&rdquo;</p>
              <a href="https://search.google.com/local/writereview?placeid=ChIJN_X_v_v_v_v_v_v_v_v_v_v" target="_blank" rel="noopener noreferrer" className="btn-p" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}>
                Review on Google
              </a>
            </div>

            {/* Yelp */}
            <div className="svc-card fu d2">
              <div className="svc-icon ic-p" style={{ width: '42px', height: '42px', marginBottom: '0.8rem' }}>
                <Search size={20} color="var(--peach)" />
              </div>
              <h3>Yelp</h3>
              <p>Search for our practice and click &ldquo;Write a Review&rdquo;. Rate our practice and leave your comment.</p>
              <a href="https://www.yelp.com/biz/porters-lake-dental-centre-porters-lake" target="_blank" rel="noopener noreferrer" className="btn-p" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}>
                Visit our Yelp Page
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" style={{ padding: '7rem 0', background: 'var(--surface)' }}>
        <div className="wrap">
          <div className="rev-head fu">
            <div>
              <div className="eyebrow">Testimonials</div>
              <h2>What Others <em>Are Saying.</em></h2>
            </div>
            <div className="rscore" style={{ textAlign: 'right' }}>
              <div className="rn">5.0</div>
              <div className="rs">★★★★★</div>
              <div className="rl">Google Reviews</div>
            </div>
          </div>
          <div className="team-grid fu d1">
            {REVIEWS.map((r, i) => (
              <div className="rev-card" key={i} style={{ minWidth: 'auto', flex: 'none' }}>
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
        </div>
      </section>
    </div>
  );
}
