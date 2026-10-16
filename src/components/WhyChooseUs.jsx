import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DESC_LINE_HEIGHT = 1.35;
const DESC_LINES = 3;

/**
 * Body copy always fills exactly 3-line height.
 * If text wraps to 1–2 lines, line-height grows so gaps expand (SS: sentence / gap / sentence).
 */
const CardDesc = ({ text }) => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fit = () => {
      const fontSize = parseFloat(getComputedStyle(el).fontSize) || 16;
      const baseLh = fontSize * DESC_LINE_HEIGHT;
      const slot = baseLh * DESC_LINES;

      // Measure natural wrap at base line-height
      el.style.height = 'auto';
      el.style.lineHeight = String(DESC_LINE_HEIGHT);
      const lines = Math.max(1, Math.round(el.scrollHeight / baseLh));

      el.style.height = `${slot}px`;
      // 2 lines → bigger gap so block matches 3-line height; 3 lines → normal lh
      el.style.lineHeight =
        lines >= DESC_LINES ? String(DESC_LINE_HEIGHT) : `${slot / lines}px`;
    };

    fit();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(fit)
        : null;
    ro?.observe(el);
    window.addEventListener('resize', fit);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [text]);

  return (
    <p
      ref={ref}
      className="text-white/85 group-hover/card:text-white transition-colors duration-300 font-medium self-end w-full max-w-[340px]"
      style={{
        fontFamily: 'Switzer, sans-serif',
        fontSize: 'clamp(12px, 3vw, 18px)',
        lineHeight: DESC_LINE_HEIGHT,
        height: `calc(${DESC_LINE_HEIGHT}em * ${DESC_LINES})`,
        letterSpacing: '-0.01em',
        fontWeight: 500,
        margin: 0,
        overflow: 'hidden',
      }}
    >
      {text}
    </p>
  );
};

const cards = [
  {
    title: "70+",
    subtitle: "Applications Developed",
    desc: "Custom web and mobile applications built for performance, security and scale.",
  },
  {
    title: "5.0",
    subtitle: "Clutch Rating",
    desc: "Most clients do not leave, and the ones who review us on Clutch tell you exactly why.",
  },
  {
    title: "6+",
    subtitle: "Years In Technology",
    desc: "Building software, websites and digital products since 2020.",
  },
  {
    title: "28",
    subtitle: "Countries Reached",
    desc: "Serving clients across 28 countries and diverse industries.",
  },
  {
    title: "300+",
    subtitle: "Websites Built",
    desc: "Responsive, high-performing websites and platforms designed around real business needs.",
  },
  {
    title: "24/7",
    subtitle: "Dedicated Support",
    desc: "We are always online, ensuring your digital platforms run smoothly around the clock.",
  }
];

/** Fixed slots so number / headline / body share one grid across every card */
const Card = ({ card }) => (
  <div
    className="group/card w-[210px] md:w-[360px] lg:w-[420px] h-[200px] md:h-[240px] lg:h-[260px] shrink-0 rounded-[20px] md:rounded-[28px] px-5 py-4 md:px-9 md:py-6 grid grid-rows-[auto_auto_1fr] gap-2 md:gap-3 text-left transition-all duration-500 bg-[#151515] hover:bg-[#1B75BB] hover:-translate-y-1.5"
  >
    {/* Row 1 — numbers share one baseline */}
    <h3
      className="text-white tracking-tight self-start w-full"
      style={{
        fontFamily: 'Switzer, sans-serif',
        fontSize: 'clamp(32px, 8vw, 64px)',
        lineHeight: 1,
        height: '1em',
        letterSpacing: '-0.04em',
        fontWeight: 500,
        margin: 0,
      }}
    >
      {card.title}
    </h3>

    {/* Row 2 — headlines start on the same horizontal line (room for 2 lines) */}
    <p
      className="text-[#25A9E0] group-hover/card:text-white transition-colors duration-300 font-semibold self-start w-full"
      style={{
        fontFamily: 'Switzer, sans-serif',
        fontSize: 'clamp(14px, 3.5vw, 22px)',
        lineHeight: 1.25,
        minHeight: 'calc(1.25em * 2)',
        letterSpacing: '-0.02em',
        wordSpacing: '0.08em',
        fontWeight: 600,
        margin: 0,
      }}
    >
      {card.subtitle}
    </p>

    {/* Row 3 — exactly 3-line height; 2-line copy expands gaps between lines */}
    <CardDesc text={card.desc} />
  </div>
);

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(headingRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              end: 'top 50%',
              scrub: 1.5,
            }
          }
        );
      }
    }, section);
    return () => ctx.revert();
  }, []);

  // Auto-marquee + drag (same loop feel as CSS animate-marquee-slider)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let x = 0;
    let rafId = 0;
    let dragging = false;
    let hoverPaused = false;
    let lastClientX = 0;
    let activePointerId = null;

    // scrollWidth forces layout, so measure it once instead of 2-3x per frame.
    let half = 0;
    let speed = 0.8;
    const measure = () => {
      half = track.scrollWidth / 2;
      // ~50s to travel one full set (matches previous CSS duration)
      speed = half > 0 ? half / (50 * 60) : 0.8;
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const wrap = (val) => {
      if (!half) return val;
      while (val <= -half) val += half;
      while (val > 0) val -= half;
      return val;
    };

    const apply = () => gsap.set(track, { x });

    // Don't animate a marquee nobody can see.
    let onScreen = true;
    const tick = () => {
      rafId = 0;
      if (!onScreen) return;
      if (!dragging && !hoverPaused) {
        x = wrap(x - speed);
        apply();
      }
      rafId = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!rafId && onScreen) rafId = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        start();
      },
      { rootMargin: '120px' }
    );
    io.observe(track);
    start();

    const onPointerDown = (e) => {
      if (e.button != null && e.button !== 0) return;
      dragging = true;
      activePointerId = e.pointerId;
      lastClientX = e.clientX;
      track.setPointerCapture?.(e.pointerId);
      track.classList.add('cursor-grabbing');
      track.classList.remove('cursor-grab');
    };

    const onPointerMove = (e) => {
      if (!dragging || e.pointerId !== activePointerId) return;
      const dx = e.clientX - lastClientX;
      lastClientX = e.clientX;
      if (dx === 0) return;
      x = wrap(x + dx);
      apply();
      // Prefer horizontal drag over page scroll when scrubbing the slider
      e.preventDefault();
    };

    const endDrag = (e) => {
      if (activePointerId != null && e.pointerId !== activePointerId) return;
      dragging = false;
      activePointerId = null;
      track.classList.add('cursor-grab');
      track.classList.remove('cursor-grabbing');
      try {
        track.releasePointerCapture?.(e.pointerId);
      } catch {
        /* already released */
      }
    };

    const onEnter = () => { hoverPaused = true; };
    const onLeave = () => {
      hoverPaused = false;
      if (!dragging) {
        track.classList.add('cursor-grab');
        track.classList.remove('cursor-grabbing');
      }
    };

    track.addEventListener('pointerdown', onPointerDown);
    track.addEventListener('pointermove', onPointerMove, { passive: false });
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('pointerenter', onEnter);
    track.addEventListener('pointerleave', onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      track.removeEventListener('pointerdown', onPointerDown);
      track.removeEventListener('pointermove', onPointerMove);
      track.removeEventListener('pointerup', endDrag);
      track.removeEventListener('pointercancel', endDrag);
      track.removeEventListener('pointerenter', onEnter);
      track.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section ref={sectionRef} data-snap-section className="relative z-20 pt-8 pb-20 sm:pt-12 md:py-20 w-full overflow-hidden">
      <div className="max-w-[1400px] mx-auto w-full px-6 md:px-10 lg:px-16 mb-12 sm:mb-16 md:mb-20">
        <h2
          ref={headingRef}
          className="text-white text-center font-medium mx-auto max-w-[1200px] will-change-transform"
          style={{
            fontFamily: 'Switzer, sans-serif',
            fontSize: 'clamp(42px, 6vw, 91px)',
            lineHeight: '1.13',
            letterSpacing: 'clamp(-1.5px, -0.3vw, -3.4px)'
          }}
        >
         Why businesses choose MarkCoders<br className="hidden md:block" /> for software development?
        </h2>
      </div>

      <div className="relative w-full overflow-hidden group/slider mt-16 md:mt-24">
        <div
          ref={trackRef}
          className="flex w-max py-4 cursor-grab select-none touch-pan-y will-change-transform"
          style={{ touchAction: 'pan-y' }}
        >
          <div className="flex gap-6 pr-6">
            {cards.map((card, idx) => (
              <Card key={`first-${idx}`} card={card} />
            ))}
          </div>

          <div className="flex gap-6 pr-6" aria-hidden="true">
            {cards.map((card, idx) => (
              <Card key={`second-${idx}`} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
