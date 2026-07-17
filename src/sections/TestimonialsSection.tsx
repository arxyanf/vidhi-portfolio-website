import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote: "Vidhi didn't just paint our café wall — she gave our space a soul. Customers come in and immediately ask about the mural. It's become part of our identity.",
    name: 'Priya & Rahul Mehta',
    title: 'Owners, The Garden Café, Jaipur',
  },
  {
    quote: "The doodle art she created for our office transformed a sterile workspace into something that actually inspires creativity. Our team loves it.",
    name: 'Arjun Kapoor',
    title: 'Founder, Studio Null, Delhi',
  },
  {
    quote: "Working with Vidhi on our hotel lobby mural was seamless. She understood the Rajasthani heritage aesthetic we wanted and made it contemporary and alive.",
    name: 'Nisha Sharma',
    title: 'Interior Director, Hotel Kesar, Pushkar',
  },
  {
    quote: "She painted live at our wedding — guests were mesmerized. The piece she created is now the centerpiece of our home.",
    name: 'Dev & Ananya Malhotra',
    title: 'Wedding Clients, Udaipur',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const heading = headingRef.current;
    const grid = gridRef.current;
    if (!section || !heading || !grid) return;

    // Heading reveal
    gsap.fromTo(
      heading,
      { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
      {
        clipPath: 'inset(0 0% 0 0)',
        opacity: 1,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Cards fade up with stagger
    const cards = grid.querySelectorAll('.testimonial-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: grid,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll()
        .filter((st) => st.trigger === section || st.trigger === grid)
        .forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-gallery"
      style={{ position: 'relative', zIndex: 1 }}
    >
      <div className="content-max">
        <h2
          ref={headingRef}
          className="heading-gallery mb-16 lg:mb-24"
          style={{ opacity: 0 }}
        >
          KIND WORDS
        </h2>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="testimonial-card relative p-8 lg:p-10"
              style={{
                opacity: 0,
                backgroundColor: '#1A1410',
                borderRadius: '2px',
              }}
            >
              {/* Decorative quotation mark */}
              <span
                className="font-display text-muted-gold absolute top-6 left-6"
                style={{ fontSize: '4rem', lineHeight: 1, opacity: 0.3 }}
              >
                &ldquo;
              </span>

              <blockquote
                className="font-display italic text-warm-cream relative z-10"
                style={{
                  fontSize: '1.3rem',
                  lineHeight: 1.5,
                  marginTop: '2rem',
                }}
              >
                {t.quote}
              </blockquote>

              <footer className="mt-8">
                <p className="font-body font-semibold uppercase tracking-widest text-sm text-dusty-gold">
                  {t.name}
                </p>
                <p className="font-body font-light text-muted-cream text-sm mt-2">
                  {t.title}
                </p>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
