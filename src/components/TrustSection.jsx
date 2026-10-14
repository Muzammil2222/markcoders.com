import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SLIDE_INTERVAL_MS = 4500;
/** Horizontal gap between testimonial slides while dragging (px) */
const SLIDE_GAP_PX = 28;

const testimonials = [
  {
    quote:
      'Pleasure to work with from start to finish. They translated complex flows into something intuitive a rare balance between aesthetics and functionality.',
    name: 'Habib Rehman',
  },
  {
    quote:
      'Saarang was very quick to respond to feedback and worked with us to get the design just right.',
    name: 'JW Reed',
  },
  {
    quote:
      'They took our messy brief and turned it into a polished experience. Fast iterations, thoughtful UX, and zero drama throughout the build.',
    name: 'Caleb Matthew',
  },
  {
    quote:
      'A rare team that cares about both craft and shipping. Our launch felt smooth, and the final product still looks fresh months later.',
    name: 'James Woody',
  },
];

const TrustSection = () => {
  const sectionRef = useRef(null);
  const bgFadeRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const timerRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const dragRef = useRef({
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastT: 0,
    velocity: 0,
    dragging: false,
    locked: false,
    originX: 0,
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const heading = headingRef.current;
      const cards = cardsRef.current?.children;

      // Same scroll-scrub char opacity reveal as AboutAndVideo
      if (heading) {
        const childNodes = Array.from(heading.childNodes);
        heading.innerHTML = '';

        let isFirstText = true;

        childNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') {
            // Keep responsive breaks (e.g. hidden sm:block) — plain <br> blows height on mobile
            const br = document.createElement('br');
            if (node.className) br.className = node.className;
            heading.appendChild(br);
            return;
          }

          const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
          if (!text) return;

          if (isFirstText) {
            // Desktop hanging indent only — 102px spacer overflows / wraps badly on mobile
            const spacer = document.createElement('span');
            spacer.className = 'hidden sm:inline-block sm:w-[102px]';
            spacer.setAttribute('aria-hidden', 'true');
            heading.appendChild(spacer);
            isFirstText = false;
          }

          const words = text.split(' ').filter(Boolean);
          words.forEach((word) => {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'inline-block mr-[0.25em] whitespace-nowrap max-w-full';

            for (const char of word) {
              const charSpan = document.createElement('span');
              charSpan.textContent = char;
              charSpan.className = 'trust-heading-char';
              charSpan.style.opacity = '0.15';
              wordSpan.appendChild(charSpan);
            }

            heading.appendChild(wordSpan);
          });
        });

        const headingChars = heading.querySelectorAll('.trust-heading-char');

        gsap.to(headingChars, {
          opacity: 1,
          stagger: 0.02,
          ease: 'none',
          scrollTrigger: {
            trigger: heading,
            start: 'top 90%',
            end: 'bottom 40%',
            scrub: true,
          },
        });
      }

      gsap.set(cards, { opacity: 0, y: 120 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'top 15%',
          scrub: 1.2,
        },
      });

      // Fade a black layer in rather than tweening the section's
      // backgroundColor — colour interpolation repaints the whole full-bleed
      // section every scrub frame, opacity on its own layer does not.
      if (bgFadeRef.current) {
        tl.fromTo(
          bgFadeRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'none', duration: 1 },
          0
        );
      }

      tl.to(
        cards,
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          ease: 'power2.out',
          duration: 0.9,
        },
        0.55
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // One step = viewport width + gap between slides
  const slideWidth = () => (viewportRef.current?.offsetWidth || 1) + SLIDE_GAP_PX;

  const trackXForIndex = (index) => -index * slideWidth();

  const goToSlide = (nextIndex, { animate = true } = {}) => {
    const n = testimonials.length;
    const clamped = ((nextIndex % n) + n) % n;
    const track = trackRef.current;
    if (!track) return;

    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
    const x = trackXForIndex(clamped);

    if (!animate) {
      gsap.set(track, { x, force3D: true });
      isAnimatingRef.current = false;
      return;
    }

    isAnimatingRef.current = true;
    gsap.to(track, {
      x,
      duration: 0.5,
      ease: 'power3.out',
      force3D: true,
      overwrite: true,
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });
  };

  const startAutoplay = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (dragRef.current.dragging || isAnimatingRef.current) return;
      const from = activeIndexRef.current;
      const to = (from + 1) % testimonials.length;
      // Wrap last → first without scrubbing the whole track backward
      goToSlide(to, { animate: from !== testimonials.length - 1 });
    }, SLIDE_INTERVAL_MS);
  };

  useEffect(() => {
    startAutoplay();
    const onResize = () => goToSlide(activeIndexRef.current, { animate: false });
    window.addEventListener('resize', onResize);
    return () => {
      clearInterval(timerRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleDotClick = (i) => {
    goToSlide(i);
    startAutoplay();
  };

  const handlePrev = () => {
    const from = activeIndexRef.current;
    const to = (from - 1 + testimonials.length) % testimonials.length;
    goToSlide(to, { animate: !(from === 0 && to === testimonials.length - 1) });
    startAutoplay();
  };

  const handleNext = () => {
    const from = activeIndexRef.current;
    const to = (from + 1) % testimonials.length;
    goToSlide(to, { animate: !(from === testimonials.length - 1 && to === 0) });
    startAutoplay();
  };

  const onPointerDown = (e) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    if (e.button != null && e.button !== 0) return;
    if (e.target.closest('button, a')) return;

    const track = trackRef.current;
    if (!track) return;

    gsap.killTweensOf(track);
    isAnimatingRef.current = false;

    const d = dragRef.current;
    d.pointerId = e.pointerId;
    d.startX = e.clientX;
    d.startY = e.clientY;
    d.lastX = e.clientX;
    d.lastT = performance.now();
    d.velocity = 0;
    d.dragging = false;
    d.locked = false;
    d.originX = trackXForIndex(activeIndexRef.current);
    clearInterval(timerRef.current);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.locked) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      d.locked = Math.abs(dx) >= Math.abs(dy);
      if (!d.locked) return;
      d.dragging = true;
    }
    if (!d.dragging) return;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    d.velocity = ((e.clientX - d.lastX) / dt) * 16; // ~px per frame
    d.lastX = e.clientX;
    d.lastT = now;

    // Follow the finger — can hold mid-way between slides (Reels-style)
    const w = slideWidth();
    const n = testimonials.length;
    let x = d.originX + dx;
    const minX = -(n - 1) * w;
    const maxX = 0;
    if (x > maxX) x = maxX + (x - maxX) * 0.35;
    else if (x < minX) x = minX + (x - minX) * 0.35;

    gsap.set(trackRef.current, { x, force3D: true });
    e.preventDefault();
  };

  const endDrag = (e) => {
    const d = dragRef.current;
    if (d.pointerId != null && e.pointerId !== d.pointerId) return;

    if (d.dragging) {
      const w = slideWidth();
      const dx = d.lastX - d.startX;
      const projected = -(d.originX + dx) / w; // fractional index under finger
      let target = Math.round(projected);

      // Fling / velocity bias like Reels
      if (Math.abs(d.velocity) > 0.8) {
        target = d.velocity < 0 ? Math.ceil(projected) : Math.floor(projected);
      } else if (Math.abs(dx) > w * 0.18) {
        target = dx < 0 ? activeIndexRef.current + 1 : activeIndexRef.current - 1;
      } else {
        target = activeIndexRef.current;
      }

      target = Math.max(0, Math.min(testimonials.length - 1, target));
      goToSlide(target);
      startAutoplay();
    } else {
      startAutoplay();
    }

    d.pointerId = null;
    d.dragging = false;
    d.locked = false;
    d.velocity = 0;
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      /* already released */
    }
  };

  return (
    <section
      ref={sectionRef}
      data-snap-section
      // overflow-x:hidden computes overflow-y to auto → nested y-scroll on mobile.
      // clip keeps horizontal bleed cut off without creating an inner scroller.
      className="relative w-full max-w-[100%] overflow-x-clip px-4 sm:px-6 md:px-12 lg:px-20 pt-16 pb-8 sm:py-24 md:py-32"
      style={{ backgroundColor: '#ffffff' }}
    >
      <div
        ref={bgFadeRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundColor: '#000000', opacity: 0, willChange: 'opacity' }}
      />
      <div className="relative z-10 max-w-[1200px] mx-auto w-full min-w-0 overflow-x-clip">
        {/* ── Heading ── */}
        <h2
          ref={headingRef}
          className="text-white font-medium leading-[1.1] sm:leading-[1.08] tracking-[-0.035em] mb-10 sm:mb-14 md:mb-20 max-w-[1100px] w-full break-words overflow-x-clip"
          style={{
            fontFamily: 'Switzer, sans-serif',
            fontSize: 'clamp(28px, 8vw, 91px)',
          }}
        >
          A Technology Partner You Can Rely On.
          <br className="hidden sm:block" />
          {' '}
          High standards. Reliable
          <br className="hidden sm:block" />
          {' '}
          Delivery.
        </h2>

        {/* ── Cards row ── */}
        <div
          ref={cardsRef}
          className="flex flex-col lg:flex-row gap-4 sm:gap-5 md:gap-6 w-full min-w-0"
        >
          {/* ── Left: Stats / trust card (blue) ── */}
          <div
            className="relative w-full lg:w-[38%] lg:flex-[0_0_38%] min-w-0 min-h-0 sm:min-h-[340px] md:min-h-[400px] flex flex-col justify-between overflow-x-clip"
            style={{
              backgroundColor: '#1B75BB',
              borderRadius: '20px',
              padding: 'clamp(24px, 4vw, 40px)',
            }}
          >
            {/* Large quotation mark */}
            <span
              className="select-none block shrink-0"
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: 'clamp(48px, 12vw, 130px)',
                lineHeight: 0.65,
                color: 'rgba(255,255,255,0.92)',
                marginBottom: '16px',
              }}
              aria-hidden
            >
              “
            </span>

            {/* Bottom text */}
            <div className="min-w-0 mt-4 sm:mt-auto">
              <p
                className="text-white font-medium tracking-[-0.02em] mb-2 sm:mb-3 break-words leading-[1.15]"
                style={{
                  fontFamily: 'Switzer, sans-serif',
                  fontSize: 'clamp(22px, 5vw, 30px)',
                }}
              >
                300+ websites.
                <br />
                70+ applications.
              </p>
              <p
                className="text-white/80"
                style={{
                  fontFamily: 'Switzer, sans-serif',
                  fontSize: 'clamp(13px, 1.6vw, 22px)',
                  fontWeight: 500,
                }}
              >
                Built for businesses across industries and markets.
              </p>
            </div>
          </div>

          {/* ── Right: Testimonial slider (dark) — swipeable on mobile ── */}
          <div
            className="relative w-full lg:flex-1 min-w-0 min-h-0 sm:min-h-[360px] md:min-h-[400px] flex flex-col overflow-x-clip touch-pan-y select-none"
            style={{
              backgroundColor: '#151515',
              borderRadius: '20px',
              padding: 'clamp(20px, 3.5vw, 36px)',
              cursor: 'grab',
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {/* Horizontal track — drag follows finger mid-slide (Reels-style) */}
            <div
              ref={viewportRef}
              className="relative flex-1 min-h-0 sm:min-h-[230px] md:min-h-[250px] overflow-hidden"
            >
              <div
                ref={trackRef}
                className="flex h-full w-full will-change-transform"
                style={{
                  backfaceVisibility: 'hidden',
                  touchAction: 'pan-y',
                  gap: SLIDE_GAP_PX,
                }}
              >
                {testimonials.map((item) => (
                  <div
                    key={item.name}
                    className="flex h-full w-full shrink-0 flex-col sm:flex-row items-center sm:items-stretch gap-4 sm:gap-6 md:gap-8 min-w-0 px-0 box-border"
                    style={{ width: '100%', minWidth: '100%', maxWidth: '100%' }}
                  >
                    <div className="shrink-0 flex items-center justify-center">
                      <div
                        className="rounded-full border border-white/10 flex items-center justify-center select-none"
                        style={{
                          width: 'clamp(88px, 22vw, 168px)',
                          height: 'clamp(88px, 22vw, 168px)',
                          backgroundColor: '#1B75BB',
                          fontFamily: 'Switzer, sans-serif',
                          fontWeight: 600,
                          fontSize: 'clamp(36px, 7vw, 64px)',
                          color: '#ffffff',
                          letterSpacing: '-0.02em',
                        }}
                        aria-hidden
                      >
                        {item.name.charAt(0).toUpperCase()}
                      </div>
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-center w-full bg-transparent px-0 py-1 sm:py-2">
                      <p
                        className="text-white/90 font-normal break-words"
                        style={{
                          fontFamily: 'Switzer, sans-serif',
                          fontSize: 'clamp(15px, 2.2vw, 24px)',
                          lineHeight: 1.55,
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {item.quote}
                      </p>
                      <div className="mt-4 sm:mt-6 min-w-0">
                        <p
                          className="text-white font-medium truncate"
                          style={{
                            fontFamily: 'Switzer, sans-serif',
                            fontSize: 'clamp(14px, 1.5vw, 16px)',
                            lineHeight: 1.3,
                          }}
                        >
                          {item.name}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom: pagination (center) + arrows (right) */}
            <div className="mt-5 sm:mt-8 flex items-center justify-between gap-3 shrink-0">
              <div className="hidden sm:block flex-1" aria-hidden />

              <div
                className="flex flex-1 sm:flex-none items-center justify-start sm:justify-center gap-2.5"
                role="tablist"
                aria-label="Testimonials"
              >
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === activeIndex}
                    aria-label={`Show testimonial ${i + 1}`}
                    onClick={() => handleDotClick(i)}
                    className="rounded-full border-0 p-0 transition-[background-color,width,height] duration-250"
                    style={{
                      width: i === activeIndex ? '10px' : '8px',
                      height: i === activeIndex ? '10px' : '8px',
                      cursor: 'pointer',
                      backgroundColor:
                        i === activeIndex
                          ? 'rgba(255,255,255,0.95)'
                          : 'rgba(255,255,255,0.28)',
                    }}
                  />
                ))}
              </div>

              <div className="flex flex-1 items-center justify-end gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={handlePrev}
                  className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-[10px] border border-white/15 bg-black text-white transition-colors duration-300 hover:bg-white hover:text-black hover:border-white"
                >
                  <ArrowLeft size={24} strokeWidth={2} className="pointer-events-none" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={handleNext}
                  className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-[10px] border border-white/15 bg-black text-white transition-colors duration-300 hover:bg-white hover:text-black hover:border-white"
                >
                  <ArrowRight size={24} strokeWidth={2} className="pointer-events-none" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
