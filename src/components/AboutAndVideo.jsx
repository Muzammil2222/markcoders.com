import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import videoImgBw from '../assets/team-bw.jpg';
import videoImgColor from '../assets/team-color.jpg';

gsap.registerPlugin(ScrollTrigger);

const AboutAndVideo = () => {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);
  const videoWrapperRef = useRef(null);
  const videoImgRef = useRef(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      // Instant scrub on touch (tracks finger, reverses on scroll-back).
      // Soft scrub on desktop only.
      const scrubOpt = coarse ? true : 0.5;

      // 1. Heading reveal — word-level on mobile (fewer nodes), char on desktop
      const headingElement = headingRef.current;
      if (headingElement) {
        const text =
          'We turn ambitious ideas into scalable digital products businesses rely on.';
        headingElement.innerHTML = '';

        const spacer = document.createElement('span');
        spacer.className = 'inline-block w-12 sm:w-20 md:w-28 lg:w-36';
        spacer.setAttribute('aria-hidden', 'true');
        headingElement.appendChild(spacer);

        const words = text.split(/\s+/).filter(Boolean);
        const animTargets = [];

        words.forEach((word) => {
          const wordSpan = document.createElement('span');
          wordSpan.className = 'inline-block mr-[0.28em] whitespace-nowrap';

          if (coarse) {
            wordSpan.classList.add('about-heading-unit');
            wordSpan.style.opacity = '0.15';
            wordSpan.style.color = '#FFFFFF';
            wordSpan.textContent = word;
            animTargets.push(wordSpan);
          } else {
            for (const char of word) {
              const charSpan = document.createElement('span');
              charSpan.textContent = char;
              charSpan.className = 'about-heading-char about-heading-unit';
              charSpan.style.opacity = '0.15';
              charSpan.style.color = '#FFFFFF';
              wordSpan.appendChild(charSpan);
              animTargets.push(charSpan);
            }
          }
          headingElement.appendChild(wordSpan);
        });

        gsap.to(animTargets, {
          opacity: 1,
          stagger: coarse ? 0.04 : 0.02,
          ease: 'none',
          scrollTrigger: {
            trigger: headingElement,
            start: 'top 85%',
            end: 'bottom 45%',
            scrub: scrubOpt,
          },
        });
      }

      // 2. About us paragraph reveal (same pattern — reverses on scroll-back)
      const paraElement = paragraphRef.current;
      if (paraElement) {
        paraElement.innerHTML = '';

        // Desktop-only first-line indent; mobile lines share one left edge
        const spacer = document.createElement('span');
        spacer.className = 'hidden md:inline-block md:w-16';
        spacer.setAttribute('aria-hidden', 'true');
        paraElement.appendChild(spacer);

        const segments = [
          { text: 'About us: ', isBold: true },
          {
            text: 'MarkCoders is a custom software development company helping businesses plan, design and build web applications, mobile apps, eCommerce platforms and digital products. We combine strategy, UI/UX, engineering and quality assurance to deliver reliable solutions from concept to launch.',
            isBold: false,
          },
        ];

        const animTargets = [];

        segments.forEach((seg) => {
          const segWords = seg.text.split(/\s+/).filter(Boolean);
          segWords.forEach((word) => {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'inline-block mr-[0.28em] whitespace-nowrap';

            if (coarse) {
              wordSpan.classList.add('about-para-unit');
              wordSpan.style.opacity = seg.isBold ? '0.35' : '0.2';
              wordSpan.style.fontWeight = seg.isBold ? '700' : '500';
              wordSpan.style.color = '#FFFFFF';
              wordSpan.textContent = word;
              animTargets.push(wordSpan);
            } else {
              for (const char of word) {
                const charSpan = document.createElement('span');
                charSpan.textContent = char;
                charSpan.className = 'about-para-char about-para-unit';
                charSpan.style.opacity = seg.isBold ? '0.35' : '0.2';
                charSpan.style.fontWeight = seg.isBold ? '700' : '500';
                charSpan.style.color = '#FFFFFF';
                wordSpan.appendChild(charSpan);
                animTargets.push(charSpan);
              }
            }
            paraElement.appendChild(wordSpan);
          });

          // Mobile: label sits on its own line above the body
          if (seg.isBold) {
            const lineBreak = document.createElement('span');
            lineBreak.className = 'block md:hidden h-2';
            lineBreak.setAttribute('aria-hidden', 'true');
            paraElement.appendChild(lineBreak);
          }
        });

        gsap.to(animTargets, {
          opacity: 1,
          stagger: coarse ? 0.025 : 0.01,
          ease: 'none',
          scrollTrigger: {
            trigger: paraElement,
            start: 'top 85%',
            end: 'bottom 50%',
            scrub: scrubOpt,
          },
        });
      }

      // 3. Video/image expand — full width scrub on all viewports
      if (videoWrapperRef.current) {
        gsap.fromTo(
          videoWrapperRef.current,
          {
            width: '40%',
            scale: 0.6,
            borderRadius: '36px',
          },
          {
            width: 'calc(100% - 48px)',
            maxWidth: '1350px',
            scale: 1,
            borderRadius: '24px',
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: videoWrapperRef.current,
              start: 'top 95%',
              end: 'top 15%',
              scrub: coarse ? true : 0.6,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      id="about-us"
      data-snap-section
      className="relative z-10 w-full bg-transparent overflow-hidden pt-10 md:pt-16 pb-24 md:pb-40"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 mb-24 md:mb-32">
        {/* (All Work) Label */}
        <div className="w-full text-center mb-[60px] sm:mb-[90px] md:mb-[110px] lg:mb-[130px]">
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-[0.12em] text-[#25A9E0] transition-transform duration-300 hover:scale-95 cursor-pointer pb-[0.1em] no-underline"
            style={{
              fontFamily: 'Switzer, sans-serif',
              fontWeight: 500,
              fontSize: 'clamp(42px, 6.5vw, 91px)',
              lineHeight: '1.13',
              letterSpacing: '-3.4px',
              backgroundImage:
                'linear-gradient(to right, rgba(37, 169, 224, 1) 0%, rgba(37, 169, 224, 0.45) 60%, rgba(37, 169, 224, 0) 100%)',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'left bottom',
              backgroundSize: '100% 3.5px',
            }}
          >
            <span>Our Work</span>
            <svg
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0 translate-y-[-0.06em] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-1"
            >
              <path
                d="M7 17L17 7M17 7H7M17 7V17"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Large Statement Heading */}
        <h3
          ref={headingRef}
          className="text-white text-center md:text-left max-w-[1300px] mb-20 md:mb-28 mx-auto md:mx-0"
          style={{
            fontFamily: 'Switzer, sans-serif',
            fontWeight: 500,
            fontSize: 'clamp(36px, 5.8vw, 91px)',
            lineHeight: '1.15',
            letterSpacing: '-0.035em',
          }}
        >
          <span className="hidden md:inline-block w-12 sm:w-20 md:w-28 lg:w-36" aria-hidden="true" />
          We turn ambitious ideas into scalable digital products businesses rely on.
        </h3>

        {/* Bottom Split Description Grid */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">
          {/* Left Column: About Paragraph & CTA Button */}
          <div className="w-full lg:max-w-[740px] flex flex-col gap-10 items-start px-4 sm:px-0">
            <div
              ref={paragraphRef}
              className="w-full text-left text-[#9ca3af]"
              style={{
                fontFamily: 'Switzer, sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(18px, 1.85vw, 26px)',
                lineHeight: '1.45',
                letterSpacing: '-0.02em',
              }}
            >
              <span className="hidden md:inline-block md:w-16" aria-hidden="true" />
              <strong className="block md:inline text-white font-bold mb-2 md:mb-0">About us:</strong>
              {' '}
              MarkCoders is a custom software development company helping businesses plan, design and build web applications, mobile apps, eCommerce platforms and digital products. We combine strategy, UI/UX, engineering and quality assurance to deliver reliable solutions from concept to launch.
            </div>

            {/* Figma Pixel-Perfect Button */}
            <div>
              <a
                href="https://calendly.com/saarang-markcoders/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-[15px] text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-xl cursor-pointer no-underline"
                style={{
                  width: '223.65px',
                  height: '52.88px',
                  borderRadius: '15px',
                  background: '#25A9E0',
                  boxShadow: '0 4px 20px rgba(37, 169, 224, 0.3)',
                  fontFamily: 'Switzer, sans-serif',
                  fontWeight: 500,
                  fontSize: '18px',
                  lineHeight: '30px',
                  letterSpacing: '-0.5px',
                }}
              >
                {/* Arrow Icon 19.08px x 19.08px */}
                <svg
                  width="19.08"
                  height="19.08"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path
                    d="M7 17L17 7M17 7H7M17 7V17"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Explore More</span>
              </a>
            </div>
          </div>

          {/* Right Column: Secondary Description */}
          <div className="w-full lg:max-w-[340px] lg:pt-2">
            <p
              className="text-[#9ca3af] text-left"
              style={{
                fontFamily: 'Switzer, sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(16px, 1.45vw, 26px)',
                lineHeight: '1.4',
                letterSpacing: '-0.02em',
              }}
            >
              From responsive websites and SaaS platforms to APIs and mobile
applications, we build intuitive, secure and high-performance products
ready to scale.
            </p>
          </div>
        </div>
      </div>

      {/* Full-width Expanding Video/Image Showcase on scroll */}
      <div className="w-full flex justify-center items-center py-6 px-0">
        <div
          ref={videoWrapperRef}
          className="group relative overflow-hidden mx-auto will-change-transform"
          style={{ width: '40%', transform: 'scale(0.6)', borderRadius: '36px' }}
        >
          {/* Natural aspect ratio — no fixed vh, so the full photo shows (not object-cover crop) */}
          <img
            ref={videoImgRef}
            src={videoImgBw}
            alt="MarkCoders team"
            className="block w-full h-auto max-h-[min(78vh,900px)] object-contain bg-[#0a0a0a]"
            decoding="async"
          />
          <img
            src={videoImgColor}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-contain opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          />
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default AboutAndVideo;
