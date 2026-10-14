import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createImageMorph } from '../lib/imageMorph';
import teamBw from '../assets/team-bw.jpg';
import teamColor from '../assets/team-color.jpg';

gsap.registerPlugin(ScrollTrigger);

const PHASE1_END = 'top 25%';
// Phase 2 starts 30px after the story text ends
const PHASE2_START = 'bottom+=30 70%';
const PHASE2_END = 'bottom+=30 15%';

const AboutStory = ({ previewImageRef }) => {
  const sectionRef = useRef(null);
  const phase1Ref = useRef(null);
  const phase2Ref = useRef(null);
  const paragraphRef = useRef(null);
  const headingRef = useRef(null);
  const statsRef = useRef(null);
  const [phase1Complete, setPhase1Complete] = useState(false);
  const [phase2Complete, setPhase2Complete] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Phase 1: hero preview → top-right image (hero card is md+ only)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    let cleanup = null;

    const setup = () => {
      cleanup?.();
      cleanup = null;

      if (!mq.matches || !previewImageRef?.current || !phase1Ref.current || !sectionRef.current) {
        setPhase1Complete(true);
        return;
      }

      setPhase1Complete(false);
      cleanup = createImageMorph({
        heroImg: previewImageRef.current,
        targetEl: phase1Ref.current,
        triggerEl: sectionRef.current,
        cloneClass: 'about-morph-clone',
        src: teamBw,
        alt: 'Team',
        start: 'top 95%',
        end: PHASE1_END,
        scrub: 0.3,
        startRadius: 15,
        endRadius: 14,
        objectFit: 'cover',
        onCompleteChange: setPhase1Complete,
      });
    };

    setup();
    mq.addEventListener('change', setup);
    return () => {
      mq.removeEventListener('change', setup);
      cleanup?.();
    };
  }, [previewImageRef]);

  // Phase 2: top-right → bottom-left (slightly larger), after text + 30px
  useEffect(() => {
    const textEl = paragraphRef.current;
    const fromEl = phase1Ref.current;
    const toEl = phase2Ref.current;
    if (!textEl || !fromEl || !toEl || !isDesktop) {
      setPhase2Complete(false);
      return undefined;
    }

    return createImageMorph({
      heroImg: fromEl,
      targetEl: toEl,
      triggerEl: textEl,
      cloneClass: 'about-morph-clone-p2',
      src: teamBw,
      alt: 'Team',
      start: PHASE2_START,
      end: PHASE2_END,
      scrub: 0.35,
      startRadius: 14,
      endRadius: 14,
      delay: 350,
      objectFit: 'cover',
      onCompleteChange: setPhase2Complete,
    });
  }, [isDesktop]);

  // Entrance Animations
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;

      const chars = paragraphRef.current?.querySelectorAll('.about-story-char');
      if (chars && chars.length) {
        gsap.to(chars, {
          opacity: 1,
          stagger: coarse ? 0.01 : 0.05,
          ...(coarse
            ? { duration: 0.55, ease: 'power2.out' }
            : { ease: 'none' }),
          scrollTrigger: {
            trigger: paragraphRef.current,
            start: 'top 85%',
            end: 'bottom 45%',
            ...(coarse
              ? { toggleActions: 'play none none none' }
              : { scrub: 1 }),
          },
        });
      }

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ...(coarse
              ? { duration: 0.55, ease: 'power2.out' }
              : { ease: 'none' }),
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 95%',
              end: 'bottom 75%',
              ...(coarse
                ? { toggleActions: 'play none none none' }
                : { scrub: 1.5 }),
            },
          }
        );
      }

      if (statsRef.current) {
        const rows = statsRef.current.querySelectorAll('.stat-row');
        gsap.fromTo(
          rows,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            ...(coarse
              ? { duration: 0.5, ease: 'power2.out' }
              : { ease: 'none' }),
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 95%',
              end: 'center 65%',
              ...(coarse
                ? { toggleActions: 'play none none none' }
                : { scrub: 1.5 }),
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const textPart1 = "Founded in 2020, MarkCoders began with a simple goal: help businesses solve real problems through technology.";
  const textPart2 = "Today, we deliver custom software, web applications, mobile apps, eCommerce platforms and digital experiences by bringing strategy, design, engineering and quality assurance together under one team.";

  const renderAnimText = (text, className) => {
    const words = text.split(' ');
    return words.map((word, wIdx) => (
      <span key={wIdx}>
        <span className="inline-block whitespace-nowrap">
          {word.split('').map((char, cIdx) => (
            <span key={cIdx} className={`about-story-char opacity-30 ${className}`}>{char}</span>
          ))}
        </span>
        {wIdx !== words.length - 1 && ' '}
      </span>
    ));
  };

  const renderTeamImages = (visible) => (
    <>
      <img
        src={teamBw}
        alt="Team"
        className="absolute inset-0 w-full h-full object-cover object-center rounded-[14px]"
        style={{ opacity: visible ? 1 : 0 }}
      />
      <img
        src={teamColor}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover object-center rounded-[14px] transition-opacity duration-500 ${
          visible
            ? 'opacity-0 group-hover:opacity-100'
            : 'opacity-0 pointer-events-none'
        }`}
      />
    </>
  );

  // Desktop: show on right until phase 2 finishes; mobile: stay on right
  const showPhase1Image = phase1Complete && (!isDesktop || !phase2Complete);
  const showPhase2Image = isDesktop && phase2Complete;

  return (
    <section
      ref={sectionRef}
      data-snap-section
      className="relative z-20 pt-16 pb-5 sm:pt-20 sm:pb-8 md:py-16 px-6 md:px-10 lg:px-16 w-full mt-2 sm:mt-6 md:mt-12 mb-5 sm:mb-8 md:mb-16 overflow-x-hidden"
    >
      <div className="max-w-[1400px] mx-auto w-full">

        {/* Mobile: exact 20px between heading and “Founded in 2020” */}
        <div className="flex flex-col gap-[40px] md:gap-10 lg:gap-24 w-full">
        <h2
          ref={headingRef}
          className="font-medium will-change-transform text-white mb-0 w-full"
          style={{
            fontFamily: 'Switzer, sans-serif',
            letterSpacing: 'clamp(-1px, -0.25vw, -3.4px)',
          }}
        >
          <span
            className="flex flex-col w-full md:hidden"
            style={{
              fontSize: 'clamp(22px, 7.2vw, 42px)',
              lineHeight: '1.2',
            }}
          >
            <span className="block w-full text-left whitespace-nowrap">
              Where We Started
            </span>
            <span className="block w-full text-center whitespace-nowrap">&</span>
            <span className="block w-full text-right whitespace-nowrap">
              Where Are We Going.
            </span>
          </span>
          <span
            className="hidden md:block"
            style={{
              fontSize: 'clamp(36px, 6vw, 91px)',
              lineHeight: '1.15',
            }}
          >
            <span className="block md:pl-16 lg:pl-28">Where we started</span>
            <span className="block">and where we are going.</span>
          </span>
        </h2>

        {/* Top row: story copy | phase 1 image (image desktop-only — avoids empty morph slot on mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 lg:gap-x-20 gap-y-5 lg:gap-y-12">
          <p
            ref={paragraphRef}
            className="max-w-[507px] font-medium text-left lg:self-start mt-0"
            style={{
              fontFamily: 'Switzer, sans-serif',
              fontSize: 'clamp(18px, 2.5vw, 26px)',
              lineHeight: 'clamp(28px, 3vw, 36px)',
              letterSpacing: '-1px'
            }}
          >
            {renderAnimText(textPart1, "text-white")}
            {' '}
            {renderAnimText(textPart2, "text-[#888888]")}
          </p>

          <div
            ref={phase1Ref}
            className="group hidden lg:block w-full aspect-[1655/950] rounded-[14px] overflow-hidden relative bg-transparent lg:self-start"
          >
            {renderTeamImages(showPhase1Image)}
          </div>
        </div>
        </div>

        {/*
          Bottom row — left image stretches to the full height of Team / Reach / Work.
        */}
        <div className="mt-5 md:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-x-16 lg:gap-x-20 gap-y-6 lg:gap-y-10 lg:items-stretch">
          <div className="hidden lg:flex w-full items-center">
            <div
              ref={phase2Ref}
              className="group relative w-full aspect-[1655/950] overflow-hidden rounded-[14px]"
            >
              {renderTeamImages(showPhase2Image)}
            </div>
          </div>

          <div ref={statsRef} className="flex flex-col justify-center">
            <div className="stat-row flex flex-col md:flex-row md:items-start gap-4 md:gap-10 py-5 md:py-8 border-b border-[#F5F5F5] will-change-transform">
              <h4
                className="w-[170px] shrink-0 font-medium text-white"
                style={{ fontFamily: 'Switzer, sans-serif', fontSize: 'clamp(22px, 2.5vw, 30px)', letterSpacing: '-1.4px' }}
              >
                The Team
              </h4>
              <p
                className="text-white/40 font-medium max-w-[445px]"
                style={{ fontFamily: 'Switzer, sans-serif', fontSize: 'clamp(18px, 2vw, 26px)', lineHeight: 'clamp(26px, 3vw, 36px)', letterSpacing: '-1px' }}
              >
                35+ specialists across project management, UI/UX, engineering, mobile
                development, QA, SEO and hosting
              </p>
            </div>

            <div className="stat-row flex flex-col md:flex-row md:items-start gap-4 md:gap-10 py-5 md:py-8 border-b border-[#F5F5F5] will-change-transform">
              <h4
                className="w-[170px] shrink-0 font-medium text-white"
                style={{ fontFamily: 'Switzer, sans-serif', fontSize: 'clamp(22px, 2.5vw, 30px)', letterSpacing: '-1.4px' }}
              >
                The Reach
              </h4>
              <p
                className="text-white/40 font-medium max-w-[445px]"
                style={{ fontFamily: 'Switzer, sans-serif', fontSize: 'clamp(18px, 2vw, 26px)', lineHeight: 'clamp(26px, 3vw, 36px)', letterSpacing: '-1px' }}
              >
                Clients across 28 countries, supporting startups and established
                businesses in diverse global markets.
              </p>
            </div>

            <div className="stat-row flex flex-col md:flex-row md:items-start gap-4 md:gap-10 py-5 md:py-8 border-b border-[#F5F5F5] will-change-transform">
              <h4
                className="w-[170px] shrink-0 font-medium text-white"
                style={{ fontFamily: 'Switzer, sans-serif', fontSize: 'clamp(22px, 2.5vw, 30px)', letterSpacing: '-1.4px' }}
              >
                The Work
              </h4>
              <p
                className="text-white/40 font-medium max-w-[445px]"
                style={{ fontFamily: 'Switzer, sans-serif', fontSize: 'clamp(18px, 2vw, 26px)', lineHeight: 'clamp(26px, 3vw, 36px)', letterSpacing: '-1px' }}
              >
                300+ websites and 70+ applications delivered across industries and
                business models.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutStory;
