import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: '70+',
    subtitle: 'Applications Developed',
    desc: 'Custom web and mobile applications built for performance, security and scale.',
  },
  {
    title: '5.0',
    subtitle: 'Clutch rating',
    desc: 'Most clients do not leave, and the ones who review us on Clutch tell you exactly why.',
  },
  {
    title: '6+',
    subtitle: 'Years in Technology',
    desc: 'Building software, websites and digital products since 2020.',
  },
  {
    title: '28',
    subtitle: 'Countries Reached',
    desc: 'Serving clients across 28 countries and diverse industries.',
  },
  {
    title: '300+',
    subtitle: 'Websites Built',
    desc: 'Responsive, high-performing websites and platforms designed around real business needs.',
  },
  {
    title: '24/7',
    subtitle: 'Dedicated support',
    desc: 'We are always online, ensuring your digital platforms run smoothly around the clock.',
  },
];

/** Mobile stack card — blue when active (top of bottom half) */
const StackCard = ({ card, cardRef }) => (
  <article
    ref={cardRef}
    className="wcu-stack-card w-full rounded-[24px] px-6 py-6 sm:px-8 sm:py-7 flex flex-col text-left bg-[#151515] shrink-0"
  >
    <h3
      className="text-white mb-1.5 tracking-tight"
      style={{
        fontFamily: 'Switzer, sans-serif',
        fontSize: 'clamp(36px, 10vw, 52px)',
        lineHeight: 1,
        letterSpacing: '-0.04em',
        fontWeight: 500,
      }}
    >
      {card.title}
    </h3>
    <p
      className="wcu-stack-sub mb-2.5 font-semibold text-[#25A9E0]"
      style={{
        fontFamily: 'Switzer, sans-serif',
        fontSize: 'clamp(15px, 4vw, 19px)',
        lineHeight: 1.25,
        letterSpacing: '-0.02em',
        fontWeight: 600,
      }}
    >
      {card.subtitle}
    </p>
    <p
      className="text-white/85 font-medium"
      style={{
        fontFamily: 'Switzer, sans-serif',
        fontSize: 'clamp(13px, 3.4vw, 16px)',
        lineHeight: 1.4,
        letterSpacing: '-0.01em',
        fontWeight: 500,
      }}
    >
      {card.desc}
    </p>
  </article>
);

/** Desktop slider card */
const SliderCard = ({ card }) => (
  <div className="group/card w-[300px] md:w-[360px] lg:w-[420px] h-[340px] md:h-[280px] lg:h-[300px] shrink-0 rounded-[28px] px-7 py-6 md:px-9 md:py-7 flex flex-col text-left transition-all duration-500 bg-[#151515] hover:bg-[#1B75BB] hover:-translate-y-1.5">
    <h3
      className="text-white mb-1.5 md:mb-2 tracking-tight"
      style={{
        fontFamily: 'Switzer, sans-serif',
        fontSize: 'clamp(42px, 4.5vw, 64px)',
        lineHeight: 1,
        letterSpacing: '-0.04em',
        fontWeight: 500,
      }}
    >
      {card.title}
    </h3>
    <p
      className="text-[#25A9E0] group-hover/card:text-white transition-colors duration-300 font-semibold mb-3"
      style={{
        fontFamily: 'Switzer, sans-serif',
        fontSize: 'clamp(16px, 1.6vw, 22px)',
        lineHeight: 1.25,
        letterSpacing: '-0.02em',
        fontWeight: 600,
      }}
    >
      {card.subtitle}
    </p>
    <p
      className="text-white/85 group-hover/card:text-white transition-colors duration-300 font-medium max-w-[340px]"
      style={{
        fontFamily: 'Switzer, sans-serif',
        fontSize: 'clamp(14px, 1.35vw, 18px)',
        lineHeight: 1.4,
        letterSpacing: '-0.01em',
        fontWeight: 500,
      }}
    >
      {card.desc}
    </p>
  </div>
);

const setActiveStyles = (el, active) => {
  if (!el) return;
  gsap.to(el, {
    backgroundColor: active ? '#1B75BB' : '#151515',
    duration: 0.3,
    overwrite: 'auto',
  });
  const sub = el.querySelector('.wcu-stack-sub');
  if (sub) {
    gsap.to(sub, {
      color: active ? '#FFFFFF' : '#25A9E0',
      duration: 0.3,
      overwrite: 'auto',
    });
  }
};

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const mobilePinRef = useRef(null);
  const cardsViewportRef = useRef(null);
  const cardsTrackRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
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
            },
          }
        );
      }
    }, section);
    return () => ctx.revert();
  }, []);

  // Mobile: pin full viewport — top 50% text stays, bottom 50% cards scrub up
  useEffect(() => {
    const pinEl = mobilePinRef.current;
    const viewport = cardsViewportRef.current;
    const track = cardsTrackRef.current;
    if (!pinEl || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(max-width: 767px)', () => {
      const cardEls = cardRefs.current.filter(Boolean);
      let activeIdx = 0;
      cardEls.forEach((el, i) => setActiveStyles(el, i === 0));

      const getTravel = () => {
        const max = track.scrollHeight - viewport.clientHeight;
        return Math.max(0, max);
      };

      const updateActive = () => {
        const viewportTop = viewport.getBoundingClientRect().top;
        let best = 0;
        let bestDist = Infinity;
        cardEls.forEach((el, i) => {
          if (!el) return;
          const dist = Math.abs(el.getBoundingClientRect().top - viewportTop);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        if (best !== activeIdx) {
          activeIdx = best;
          cardEls.forEach((el, j) => setActiveStyles(el, j === best));
        }
      };

      const st = ScrollTrigger.create({
        trigger: pinEl,
        start: 'top top',
        end: () => `+=${getTravel() + window.innerHeight * 0.35 * Math.max(1, cards.length - 1)}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const travel = getTravel();
          gsap.set(track, { y: -travel * self.progress });
          updateActive();
        },
      });

      const refresh = () => ScrollTrigger.refresh();
      requestAnimationFrame(refresh);
      const t = window.setTimeout(refresh, 400);

      return () => {
        window.clearTimeout(t);
        st.kill();
        gsap.set(track, { clearProps: 'transform' });
        cardEls.forEach((el) => {
          if (!el) return;
          gsap.set(el, { clearProps: 'backgroundColor' });
          const sub = el.querySelector('.wcu-stack-sub');
          if (sub) gsap.set(sub, { clearProps: 'color' });
        });
      };
    });

    return () => mm.revert();
  }, []);

  // Desktop-only auto-marquee + drag
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mq = window.matchMedia('(min-width: 768px)');
    let cleanup = null;

    const setup = () => {
      cleanup?.();
      cleanup = null;
      if (!mq.matches) return;

      let x = 0;
      let rafId = 0;
      let dragging = false;
      let hoverPaused = false;
      let lastClientX = 0;
      let activePointerId = null;

      let half = 0;
      let speed = 0.8;
      const measure = () => {
        half = track.scrollWidth / 2;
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

      const onEnter = () => {
        hoverPaused = true;
      };
      const onLeave = () => {
        hoverPaused = false;
        if (!dragging) {
          track.classList.add('cursor-grab');
          track.classList.remove('cursor-grabbing');
        }
      };

      track.classList.add('cursor-grab');
      track.addEventListener('pointerdown', onPointerDown);
      track.addEventListener('pointermove', onPointerMove, { passive: false });
      track.addEventListener('pointerup', endDrag);
      track.addEventListener('pointercancel', endDrag);
      track.addEventListener('pointerenter', onEnter);
      track.addEventListener('pointerleave', onLeave);

      cleanup = () => {
        if (rafId) cancelAnimationFrame(rafId);
        io.disconnect();
        ro.disconnect();
        gsap.set(track, { clearProps: 'transform' });
        track.removeEventListener('pointerdown', onPointerDown);
        track.removeEventListener('pointermove', onPointerMove);
        track.removeEventListener('pointerup', endDrag);
        track.removeEventListener('pointercancel', endDrag);
        track.removeEventListener('pointerenter', onEnter);
        track.removeEventListener('pointerleave', onLeave);
      };
    };

    setup();
    mq.addEventListener('change', setup);

    return () => {
      mq.removeEventListener('change', setup);
      cleanup?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-snap-section
      className="relative z-20 md:pt-12 md:pb-20 md:py-20 w-full overflow-hidden"
    >
      {/* Desktop heading */}
      <div className="hidden md:block max-w-[1400px] mx-auto w-full px-5 sm:px-6 md:px-10 lg:px-16 mb-10 sm:mb-14 md:mb-20">
        <h2
          ref={headingRef}
          className="text-white text-center font-medium mx-auto max-w-[1200px] will-change-transform"
          style={{
            fontFamily: 'Switzer, sans-serif',
            fontSize: 'clamp(32px, 7.5vw, 91px)',
            lineHeight: '1.13',
            letterSpacing: 'clamp(-1.5px, -0.3vw, -3.4px)',
          }}
        >
          Why businesses choose MarkCoders
          <br /> for software development?
        </h2>
      </div>

      {/*
        Mobile: full-viewport pin
        — top 50%: heading (stays put)
        — bottom 50%: cards scrub upward; top card = blue
      */}
      <div
        ref={mobilePinRef}
        className="md:hidden flex flex-col h-[100svh] w-full bg-[#030712]"
      >
        <div className="flex-[0_0_50%] min-h-0 flex flex-col justify-center px-5 sm:px-6 pt-16 pb-4">
          <p
            className="text-white/45 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase mb-4"
            style={{ fontFamily: 'Switzer, sans-serif' }}
          >
            About Us
          </p>
          <h2
            className="text-white text-center font-medium mx-auto max-w-[560px]"
            style={{
              fontFamily: 'Switzer, sans-serif',
              fontSize: 'clamp(28px, 7vw, 42px)',
              lineHeight: '1.15',
              letterSpacing: 'clamp(-1.2px, -0.25vw, -2px)',
            }}
          >
            Why businesses choose MarkCoders for software development?
          </h2>
        </div>

        <div
          ref={cardsViewportRef}
          className="flex-[0_0_50%] min-h-0 overflow-hidden px-5 sm:px-6 pb-6"
        >
          <div
            ref={cardsTrackRef}
            className="flex flex-col gap-3.5 will-change-transform max-w-[560px] mx-auto"
          >
            {cards.map((card, i) => (
              <StackCard
                key={card.title}
                card={card}
                cardRef={(el) => {
                  cardRefs.current[i] = el;
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop: horizontal slider (temporary) */}
      <div className="hidden md:block relative w-full overflow-hidden group/slider mt-16 md:mt-24">
        <div
          ref={trackRef}
          className="flex w-max py-4 cursor-grab select-none touch-pan-y will-change-transform"
          style={{ touchAction: 'pan-y' }}
        >
          <div className="flex gap-6 pr-6">
            {cards.map((card, idx) => (
              <SliderCard key={`first-${idx}`} card={card} />
            ))}
          </div>

          <div className="flex gap-6 pr-6" aria-hidden="true">
            {cards.map((card, idx) => (
              <SliderCard key={`second-${idx}`} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
