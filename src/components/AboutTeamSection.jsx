import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import saarangBw from '../assets/B&W HEADSHOTS/SAARANG.jpg';
import shameekBw from '../assets/B&W HEADSHOTS/SHAHMEEK.jpg';
import muzammilBw from '../assets/B&W HEADSHOTS/MUZAMMIL.jpg';
import affanBw from '../assets/B&W HEADSHOTS/Affan.jpg';
import amanBw from '../assets/B&W HEADSHOTS/AMAN.jpg';
import ammarBw from '../assets/B&W HEADSHOTS/AMMAR.jpg';
import shahzaibBw from '../assets/B&W HEADSHOTS/SHAHZAIB.jpg';

import saarangColor from '../assets/COLORFUL HEADSHOTS/SAARANG.jpg';
import shameekColor from '../assets/COLORFUL HEADSHOTS/SHAHMEEK.jpg';
import muzammilColor from '../assets/COLORFUL HEADSHOTS/MUZAMMIL.jpg';
import affanColor from '../assets/COLORFUL HEADSHOTS/AFFAN.jpg';
import amanColor from '../assets/COLORFUL HEADSHOTS/AMAN.jpg';
import ammarColor from '../assets/COLORFUL HEADSHOTS/AMMAR.jpg';
import shahzaibColor from '../assets/COLORFUL HEADSHOTS/SHAHZAIB.jpg';

gsap.registerPlugin(ScrollTrigger);

const baseMembers = [
  { name: "Saarang Ali", title: "Co-Founder & CEO", imgBw: saarangBw, imgColor: saarangColor, linkedin: 'https://www.linkedin.com/in/saarang-ali/' },
  { name: "Syed Shamekh Hussain", title: "Co-Founder & COO", imgBw: shameekBw, imgColor: shameekColor, linkedin: 'https://www.linkedin.com/in/syed-shamekh-hussain/' },
  { name: "Bilal Tunio", title: "Co-Founder & CTO" }, // no photo
  { name: "Muzammil Ahmed", title: "Co-Founder & CAO", imgBw: muzammilBw, imgColor: muzammilColor, linkedin: 'https://www.linkedin.com/in/muzammil-shk/' },
  { name: "Affan Abdullah", title: "Director Of Sales", imgBw: affanBw, imgColor: affanColor, linkedin: 'https://www.linkedin.com/in/affan-abdullah-97b7a029b/' },
  { name: "Aman Raza", title: "Creative Director", imgBw: amanBw, imgColor: amanColor, linkedin: 'https://www.linkedin.com/in/aman-raza-618a8723a/' },
  { name: "Ammar Sheikh", title: "Project Manager", imgBw: ammarBw, imgColor: ammarColor, linkedin: 'https://www.linkedin.com/in/ammar-shaikhhh/' },
  { name: "Shahzaib Ali", title: "Senior Developer", imgBw: shahzaibBw, imgColor: shahzaibColor, linkedin: 'https://www.linkedin.com/in/shahzaib-ali1/' },
];

const displayMembers = baseMembers;

const photoMembers = baseMembers.filter((m) => m.imgBw);

const PhotoCard = ({ member }) => {
  const cardClass =
    'group relative w-[140px] md:w-[180px] lg:w-[205px] h-[190px] md:h-[240px] lg:h-[282px] rounded-[15px] overflow-hidden shrink-0 block no-underline cursor-grab select-none';

  const blockNativeDrag = (e) => {
    e.preventDefault();
  };

  const imgStyle = { WebkitUserDrag: 'none' };

  const content = (
    <>
      <img
        src={member.imgBw}
        alt={member.name}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
        draggable={false}
        onDragStart={blockNativeDrag}
        style={imgStyle}
      />
      <img
        src={member.imgColor}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105 pointer-events-none"
        draggable={false}
        onDragStart={blockNativeDrag}
        style={imgStyle}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 pointer-events-none">
        <p
          className="text-white font-medium text-[13px] md:text-[15px] leading-tight"
          style={{ fontFamily: 'Switzer, sans-serif' }}
        >
          {member.name}
        </p>
        <p
          className="text-white/75 text-[11px] md:text-[13px] mt-0.5 leading-snug"
          style={{ fontFamily: 'Switzer, sans-serif' }}
        >
          {member.title}
        </p>
      </div>
    </>
  );

  if (member.linkedin) {
    return (
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} — ${member.title} on LinkedIn`}
        className={cardClass}
        draggable={false}
        onDragStart={blockNativeDrag}
      >
        {content}
      </a>
    );
  }

  return (
    <div className={cardClass} draggable={false} onDragStart={blockNativeDrag}>
      {content}
    </div>
  );
};

const TeamSection = ({ roundedTop = false }) => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descRef = useRef(null);
  const rightSideRef = useRef(null);
  const rightTrackRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    // Desktop: pin the whole section; only the right column moves with scroll
    mm.add('(min-width: 1024px)', () => {
      const rightTrack = rightTrackRef.current;
      const rightCol = rightSideRef.current;
      if (!rightTrack || !rightCol) return;

      const getTravel = () => {
        const visible = rightCol.clientHeight;
        const total = rightTrack.scrollHeight;
        return Math.max(0, total - visible);
      };

      gsap.set(rightTrack, { y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(getTravel(), 200) + window.innerHeight * 0.35}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(rightTrack, {
        y: () => -getTravel(),
        ease: 'none',
      });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    let ctx = gsap.context(() => {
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

      const chars = descRef.current?.querySelectorAll('.team-desc-char');
      if (chars && chars.length) {
        gsap.to(chars, {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 30%',
            scrub: 1.5,
          }
        });
      }

      if (rightSideRef.current) {
        gsap.fromTo(rightSideRef.current,
          { x: 150, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              end: 'top 45%',
              scrub: 1.5,
            }
          }
        );
      }
    }, section);

    const refresh = () => ScrollTrigger.refresh(true);
    requestAnimationFrame(refresh);
    const timers = [200, 800].map((ms) => window.setTimeout(refresh, ms));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      ctx.revert();
      mm.revert();
    };
  }, []);

  // Auto-marquee + drag (same as WhyChooseUs — works on mobile and desktop)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let x = 0;
    let rafId = 0;
    let pointerActive = false;
    let hoverPaused = false;
    let startClientX = 0;
    let lastClientX = 0;
    let activePointerId = null;
    let didDrag = false;
    let captured = false;
    const DRAG_THRESHOLD = 8;

    let half = 0;
    let speed = 0.6;
    const measure = () => {
      half = track.scrollWidth / 2;
      speed = half > 0 ? half / (45 * 60) : 0.6;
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
      // Pause auto-scroll while pointer is down or hovering
      if (!pointerActive && !hoverPaused) {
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
      pointerActive = true;
      didDrag = false;
      captured = false;
      activePointerId = e.pointerId;
      startClientX = e.clientX;
      lastClientX = e.clientX;
      // Don't capture yet — so a simple click still hits the LinkedIn <a>
    };

    const onPointerMove = (e) => {
      if (!pointerActive || e.pointerId !== activePointerId) return;

      if (!didDrag) {
        if (Math.abs(e.clientX - startClientX) < DRAG_THRESHOLD) return;
        didDrag = true;
        lastClientX = e.clientX;
        try {
          track.setPointerCapture?.(e.pointerId);
          captured = true;
        } catch {
          /* ignore */
        }
        track.classList.add('cursor-grabbing');
        track.classList.remove('cursor-grab');
        return;
      }

      const dx = e.clientX - lastClientX;
      lastClientX = e.clientX;
      if (dx === 0) return;
      x = wrap(x + dx);
      apply();
      e.preventDefault();
    };

    const endDrag = (e) => {
      if (activePointerId != null && e.pointerId !== activePointerId) return;
      pointerActive = false;
      activePointerId = null;
      track.classList.add('cursor-grab');
      track.classList.remove('cursor-grabbing');
      if (captured) {
        try {
          track.releasePointerCapture?.(e.pointerId);
        } catch {
          /* already released */
        }
      }
      captured = false;
      // didDrag cleared on next click handler or next pointerdown
    };

    // Block link navigation only after a real drag
    const onClickCapture = (e) => {
      if (!didDrag) return;
      e.preventDefault();
      e.stopPropagation();
      didDrag = false;
    };

    const onDragStart = (e) => {
      e.preventDefault();
    };

    const onEnter = () => { hoverPaused = true; };
    const onLeave = () => {
      hoverPaused = false;
      if (!pointerActive) {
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
    track.addEventListener('click', onClickCapture, true);
    track.addEventListener('dragstart', onDragStart, true);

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
      track.removeEventListener('click', onClickCapture, true);
      track.removeEventListener('dragstart', onDragStart, true);
    };
  }, []);

  const textPart = "We are a multidisciplinary team of 35+ professionals across project management, UI/UX, web and software engineering, mobile development, QA, SEO and hosting - working together from Karachi to deliver reliable digital products for clients worldwide.";

  const renderAnimText = (text, className) => {
    const words = text.split(' ');
    return words.map((word, wIdx) => (
      <span key={wIdx}>
        <span className="inline-block whitespace-nowrap">
          {word.split('').map((char, cIdx) => (
            <span key={cIdx} className={`team-desc-char opacity-20 ${className}`}>{char}</span>
          ))}
        </span>
        {wIdx !== words.length - 1 && ' '}
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      className={`relative w-full pt-5 pb-12 md:py-32 lg:py-16 overflow-hidden lg:h-[100svh] ${roundedTop ? 'rounded-t-[40px] md:rounded-t-[80px]' : ''}`}
      style={{
        background: '#F5F5F5',
        marginTop: roundedTop ? 20 : 0,
        zIndex: roundedTop ? 20 : 1,
      }}
    >
      <div className="w-full flex flex-col items-center lg:h-full">

        <h2
          ref={headingRef}
          className="text-[#111111] font-medium mb-6 md:mb-24 lg:mb-10 will-change-transform px-5 sm:px-6 shrink-0 w-full max-w-[1100px] mx-auto overflow-x-clip"
          style={{
            fontFamily: 'Switzer, sans-serif',
            fontSize: 'clamp(26px, 8.2vw, 91px)',
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
          }}
        >
          <span className="block w-full text-left whitespace-nowrap">Meet The Team</span>
          <span className="block w-full text-right whitespace-nowrap">Behind MarkCoders</span>
        </h2>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-start lg:flex-1 lg:min-h-0">

          <div className="lg:col-span-5 flex flex-col pt-4 px-6 md:px-10 lg:pr-10" style={{ paddingLeft: 'max(1.5rem, calc((100vw - 1400px) / 2 + 1.5rem))' }}>
            <p
              ref={descRef}
              className="text-[18px] md:text-[28px] leading-[1.4] font-medium max-w-[400px] will-change-transform"
              style={{ fontFamily: 'Switzer, sans-serif' }}
            >
              {renderAnimText(textPart, "text-[#111111]")}
            </p>
          </div>

          <div
            ref={rightSideRef}
            className="lg:col-span-7 flex flex-col will-change-transform pl-6 md:pl-10 lg:pl-12 w-full lg:h-full lg:min-h-0 lg:overflow-hidden"
          >
            {/* Moves with pin-scrub on desktop; slider + list stay as-is */}
            <div ref={rightTrackRef} className="will-change-transform">
              {/* Original horizontal strip — auto-scrolls (pauses on hover) */}
              <div className="w-full overflow-hidden">
                <div
                  ref={trackRef}
                  className="flex w-max cursor-grab select-none touch-pan-y will-change-transform"
                  style={{ touchAction: 'pan-y' }}
                >
                  <div className="flex gap-4 md:gap-6 pr-4 md:pr-6">
                    {photoMembers.map((member) => (
                      <PhotoCard key={`a-${member.name}`} member={member} />
                    ))}
                  </div>
                  <div className="flex gap-4 md:gap-6 pr-4 md:pr-6" aria-hidden="true">
                    {photoMembers.map((member) => (
                      <PhotoCard key={`b-${member.name}`} member={member} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 mt-12 md:mt-16 w-full pr-6 md:pr-10 lg:pr-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))] pb-8">
                {displayMembers.map((member, i) => (
                  <div key={`name-${i}`} className="flex flex-col">
                    <h3 className="text-[#111111] font-medium text-[22px] md:text-[40px]" style={{ fontFamily: 'Switzer, sans-serif' }}>
                      {member.name}
                    </h3>
                    <p className="text-[#888888] text-[16px] md:text-[26px] mt-1" style={{ fontFamily: 'Switzer, sans-serif' }}>
                      {member.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TeamSection;
