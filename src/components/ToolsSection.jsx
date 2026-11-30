import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSectionBgTransition } from '../lib/sectionBgTransition';

import chatgptImg from '../assets/tech-icons/chatgpt.jpg';
import claudeImg from '../assets/tech-icons/claude.jpg';
import codexImg from '../assets/tech-icons/codex.jpg';
import cursorImg from '../assets/tech-icons/cursor.jpg';
import geminiImg from '../assets/tech-icons/gemini.jpg';

gsap.registerPlugin(ScrollTrigger);

/* Same pin-stack constants as ServiceFramework — see .cursor/rules/service-framework-stack.mdc */
const NAV_TOP_PX = 88;
const CARD_TOP_STEP = 14;
const CARD_TOP_STEP_MAX = 56;

const cardTopPx = (index, navTop) =>
  navTop + Math.min(index * CARD_TOP_STEP, CARD_TOP_STEP_MAX);

const createSticky = ({ slot, pinEl, endTrigger, top }) =>
  ScrollTrigger.create({
    trigger: slot,
    pin: pinEl,
    pinSpacing: false,
    start: `top ${top}px`,
    endTrigger,
    end: () => `bottom ${top + pinEl.offsetHeight}px`,
    invalidateOnRefresh: true,
    anticipatePin: 1,
  });

const tools = [
  { name: 'ChatGPT', img: chatgptImg },
  { name: 'Claude', img: claudeImg },
  { name: 'Codex', img: codexImg },
  { name: 'Cursor', img: cursorImg },
  { name: 'Gemini', img: geminiImg },
];

const cards = [
  {
    number: '01',
    title: 'APP DEVELOPMENT',
    desc: 'We design and develop mobile apps, web applications, SaaS products, customer portals, dashboards, and internal tools around your users and business requirements.',
    to: '/services/app-development',
  },
  {
    number: '02',
    title: 'WEBSITE DEVELOPMENT',
    desc: 'Modern, responsive websites designed to communicate your value clearly and guide visitors toward inquiries, bookings, purchases, or other important actions.',
    to: '/services/web-development',
  },
  {
    number: '03',
    title: 'CMS DEVELOPMENT',
    desc: 'Flexible websites and online stores that give your team practical control over pages, products, media, and everyday content updates.',
    to: '/services/cms-development',
  },
  {
    number: '04',
    title: 'UI/UX DESIGN',
    desc: 'User journeys, interfaces, and interactive experiences designed around how people understand, navigate, and use your digital product.',
    to: '/services/ui-ux',
  },
  {
    number: '05',
    title: 'GRAPHIC DESIGN',
    desc: 'Brand identities and digital visuals that help your business remain recognizable wherever customers interact with it.',
    to: '/services/graphic-design',
  },
  {
    number: '06',
    title: 'API INTEGRATION & AUTOMATION',
    desc: 'Connected platforms and automated workflows that reduce repetitive work, improve data movement, and help your business tools work together.',
    to: '/services/api-integration',
  },
  {
    number: '07',
    title: 'CYBERSECURITY SERVICES',
    desc: "Security, from a builder's perspective — penetration testing, risk and compliance readiness, cloud and configuration review, control validation, and SOC maturity.",
    to: '/services/cybersecurity',
  },
];

const ToolsSection = () => {
  const sectionRef = useRef(null);
  const leftSlotRef = useRef(null);
  const leftRef = useRef(null);
  const cardsWrapperRef = useRef(null);
  const slotRefs = useRef([]);
  const pinRefs = useRef([]);
  const cardRefs = useRef([]);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Top block: cream → dark (tech icons / headings)
  useEffect(() => {
    return initSectionBgTransition(sectionRef.current, {
      from: '#f5f5f0',
      to: '#030712',
      start: 'top bottom',
      end: 'top 55%',
      scrub: 1.2,
      colorTargets: [
        { selector: '.tools-heading', from: '#111111', to: '#ffffff' },
      ],
    });
  }, []);

  // Top headings + tool icons reveal
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const headings = root.querySelectorAll('.tools-heading');
      const icons = root.querySelectorAll('.tool-icon');

      if (headings.length) {
        gsap.fromTo(
          headings,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headings[0],
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }

      if (icons.length) {
        gsap.fromTo(
          icons,
          { opacity: 0, scale: 0.6, y: 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            stagger: 0.05,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: icons[0],
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // Bottom: ServiceFramework-style pinned card stack (stays on black)
  useEffect(() => {
    const wrapper = cardsWrapperRef.current;
    const leftIntro = leftRef.current;
    if (!wrapper) return;

    slotRefs.current.length = cards.length;
    pinRefs.current.length = cards.length;
    cardRefs.current.length = cards.length;

    const mm = gsap.matchMedia();

    const introCtx = gsap.context(() => {
      if (!leftIntro) return;
      gsap.fromTo(
        leftIntro.children,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: leftIntro,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        },
      );
    }, leftIntro);

    const setupCardStack = ({ stickLeft = false, navTop = NAV_TOP_PX } = {}) => {
      const slots = slotRefs.current;
      const cardEls = cardRefs.current;
      const pins = pinRefs.current;

      if (stickLeft && leftSlotRef.current && leftRef.current) {
        createSticky({
          slot: leftSlotRef.current,
          pinEl: leftRef.current,
          endTrigger: wrapper,
          top: navTop,
        });
      }

      slots.forEach((slot, i) => {
        const card = cardEls[i];
        const pinEl = pins[i];
        if (!slot || !card || !pinEl) return;

        createSticky({
          slot,
          pinEl,
          endTrigger: wrapper,
          top: cardTopPx(i, navTop),
        });

        const nextSlot = slots[i + 1];
        if (nextSlot) {
          gsap.fromTo(
            card,
            { scale: 1, opacity: 1 },
            {
              scale: 0.95,
              opacity: 0.55,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: nextSlot,
                start: 'top bottom',
                end: `top ${cardTopPx(i + 1, navTop)}px`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });

      return () =>
        gsap.set(cardEls.filter(Boolean), { clearProps: 'transform,opacity' });
    };

    mm.add('(min-width: 1024px)', () => setupCardStack({ stickLeft: true }));

    mm.add('(min-width: 768px) and (max-width: 1023px)', () =>
      setupCardStack({ stickLeft: false, navTop: 72 }),
    );

    mm.add('(max-width: 767px)', () => {
      cardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          },
        );
      });
    });

    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    const refresh = () => ScrollTrigger.refresh();
    requestAnimationFrame(refresh);
    const t = window.setTimeout(refresh, 400);

    return () => {
      window.clearTimeout(t);
      introCtx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-snap-section
      className="relative w-full py-10 md:py-32"
      style={{ backgroundColor: '#f5f5f0' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-12">
        {/* —— Part 1: Technology & tools (unchanged) —— */}
        <div className="flex flex-col mb-10 md:mb-32">
          <div className="overflow-hidden mb-3 md:mb-8 text-center md:text-left">
            <h2
              className="tools-heading font-medium tracking-tight leading-[1.05] pb-[0.12em]"
              style={{
                fontFamily: 'Switzer, sans-serif',
                fontSize: 'clamp(56px, 9vw, 110px)',
                letterSpacing: '-0.04em',
              }}
            >
              Our Technology &
            </h2>
          </div>

          <div
            className="flex flex-wrap items-end justify-center gap-x-[12px] gap-y-3 md:gap-[23px] my-0 md:my-2 relative z-10 min-h-[56px] md:h-[120px] pb-1 md:pb-0"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {tools.map((tool, index) => {
              const isHovered = hoveredIndex === index;
              const isAdjacent =
                hoveredIndex === index - 1 || hoveredIndex === index + 1;
              const isFar = hoveredIndex !== null && !isHovered && !isAdjacent;

              const baseSize = 'w-[48px] h-[48px] md:w-[73px] md:h-[73px]';
              const adjacentSize = 'w-[56px] h-[56px] md:w-[84px] md:h-[84px]';
              const hoveredSize = 'w-[64px] h-[64px] md:w-[104px] md:h-[104px]';

              const currentSizeClass = isHovered
                ? hoveredSize
                : isAdjacent
                  ? adjacentSize
                  : baseSize;

              return (
                <div
                  key={tool.name}
                  className="tool-icon relative group flex flex-col items-center justify-end md:h-full"
                  onMouseEnter={() => setHoveredIndex(index)}
                >
                  <div
                    className={`${currentSizeClass} rounded-[12px] md:rounded-[22px] flex items-center justify-center cursor-pointer overflow-hidden bg-[#f5f5f5]`}
                    style={{
                      transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: isHovered
                        ? '0 16px 32px rgba(0,0,0,0.45)'
                        : isAdjacent
                          ? '0 8px 20px rgba(0,0,0,0.35)'
                          : '0 4px 12px rgba(0,0,0,0.25)',
                      transform: isHovered
                        ? 'translateY(-12px)'
                        : isAdjacent
                          ? 'translateY(-6px)'
                          : 'translateY(0)',
                      opacity: isFar ? 0.85 : 1,
                    }}
                  >
                    <img
                      src={tool.img}
                      alt={tool.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className="absolute top-full mt-3 pointer-events-none z-30"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      transform: isHovered
                        ? 'translateY(0) scale(1)'
                        : 'translateY(-10px) scale(0.95)',
                    }}
                  >
                    <span className="bg-[#1a1a1a] text-white text-[11px] font-bold py-[6px] px-[12px] rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.4)] border border-white/10 whitespace-nowrap tracking-wide">
                      {tool.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative z-0 overflow-hidden flex justify-center md:justify-end w-full mt-3 md:mt-8">
            <h2
              className="tools-heading font-medium tracking-tight leading-[1.05] pb-[0.12em] text-center md:text-left"
              style={{
                fontFamily: 'Switzer, sans-serif',
                fontSize: 'clamp(56px, 9vw, 110px)',
                letterSpacing: '-0.04em',
              }}
            >
              Your Growth.
            </h2>
          </div>
        </div>
      </div>

      {/* —— Part 2: ServiceFramework-style stacked cards (black) —— */}
      <div className="w-[90vw] mx-auto flex flex-col lg:flex-row justify-between items-start gap-6 lg:gap-12 pt-2 md:pt-4 lg:pt-8 pb-5 md:pb-40">
        <div ref={leftSlotRef} className="w-full lg:w-[min(553px,38%)] shrink-0">
          <div ref={leftRef} className="flex flex-col gap-5 md:gap-10">
            <p
              className="text-white/90 select-none"
              style={{
                fontFamily: 'Switzer, sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(16px, 2vw, 26px)',
                lineHeight: 1.4,
                letterSpacing: '-0.02em',
                maxWidth: '480px',
              }}
            >
              We use modern frameworks, cloud platforms and proven engineering
              practices to build secure, scalable digital products. From custom
              software and APIs to eCommerce and mobile apps, every technology
              choice is driven by performance, maintainability and business
              growth.
            </p>

            <Link
              to="/services"
              className="inline-flex items-center gap-3 text-white transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer w-fit shrink-0 no-underline"
              style={{
                height: '53px',
                paddingLeft: '18px',
                paddingRight: '22px',
                borderRadius: '14px',
                background: '#25A9E0',
                boxShadow: '0 4px 20px rgba(37, 169, 224, 0.3)',
                fontFamily: 'Switzer, sans-serif',
                fontWeight: 500,
                fontSize: '18px',
                lineHeight: '30px',
                letterSpacing: '-0.5px',
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 -rotate-45"
                aria-hidden
              >
                <path
                  d="M1 7H13M13 7L7 1M13 7L7 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Explore Our Process
            </Link>
          </div>
        </div>

        <div
          ref={cardsWrapperRef}
          className="relative w-full lg:flex-1 lg:max-w-[700px] lg:pb-[30vh]"
        >
          {cards.map((card, index) => {
            const isLast = index === cards.length - 1;

            return (
              <div
                key={card.number}
                ref={(el) => {
                  slotRefs.current[index] = el;
                }}
                className={isLast ? 'mb-0 md:mb-[35vh]' : 'mb-4 md:mb-[50vh]'}
              >
                <div
                  ref={(el) => {
                    pinRefs.current[index] = el;
                  }}
                >
                  <Link
                    to={card.to}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className="service-stack-card group relative w-full max-w-[678.71px] ml-auto min-h-[240px] md:min-h-[280px] bg-white rounded-[24px] p-8 md:p-10 flex flex-col justify-between no-underline"
                    style={{
                      zIndex: index + 1,
                      boxShadow: '0px 0px 13px 0px rgba(140, 140, 140, 0.25)',
                    }}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5 md:mb-6">
                        <h3
                          className="uppercase select-none text-left"
                          style={{
                            fontFamily: 'Switzer, sans-serif',
                            fontWeight: 600,
                            fontSize: 'clamp(22px, 2.4vw, 32px)',
                            lineHeight: '100%',
                            letterSpacing: '-1.4px',
                            color: '#25A9E0',
                          }}
                        >
                          {card.title}
                        </h3>
                        <span
                          className="uppercase select-none shrink-0"
                          style={{
                            fontFamily: 'Switzer, sans-serif',
                            fontWeight: 600,
                            fontSize: 'clamp(22px, 2.4vw, 32px)',
                            lineHeight: '100%',
                            letterSpacing: '-1.4px',
                            color: '#25A9E0',
                          }}
                        >
                          {card.number}
                        </span>
                      </div>

                      <p
                        className="max-w-[520px] text-left"
                        style={{
                          fontFamily: 'Switzer, sans-serif',
                          fontWeight: 500,
                          fontSize: 'clamp(16px, 1.5vw, 20px)',
                          lineHeight: '1.45',
                          letterSpacing: '-0.5px',
                          color: '#1E1E1E',
                        }}
                      >
                        {card.desc}
                      </p>
                    </div>

                    <div className="flex justify-end mt-8 md:mt-10">
                      <div
                        className="w-9 h-9 rounded-[8px] flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{ background: '#f2f2f2' }}
                        aria-hidden
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="text-[#111] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          <path
                            d="M4 12L12 4M12 4H5.33M12 4V10.67"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
