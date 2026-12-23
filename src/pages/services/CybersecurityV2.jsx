import { Fragment, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../../components/Navbar';
import ServiceHero from '../../components/service-page/ServiceHero';
import ServiceShowcase from '../../components/service-page/ServiceShowcase';
import Footer from '../../components/Footer';
import { cybersecurityV2Data, CALENDLY_URL, CTA_LABEL } from './data/cybersecurityV2';

gsap.registerPlugin(ScrollTrigger);

const SECTION_X = 'px-6 md:px-10 lg:px-16';
const CONTAINER = 'max-w-[1400px] mx-auto';
const H2_STYLE = {
  fontSize: 'clamp(34px, 5vw, 68px)',
  lineHeight: '1.08',
  letterSpacing: 'max(-1.5px, -0.03em)',
};
/** #25A9E0 is too light for small text on white — this is the same hue, readable. */
const BLUE_ON_WHITE = 'text-[#0B76A8]';
/** Shared by the certifications header and its rows, so the columns line up. */
const CERT_COLUMNS = 'sm:grid-cols-[150px_minmax(0,1fr)_120px] gap-x-6';

const ArrowDiag = () => (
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
);

const BookButton = ({ className = '' }) => (
  <a
    href={CALENDLY_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-3 px-6 py-3.5 rounded-[14px] text-[17px] font-medium text-white w-fit shrink-0 no-underline bg-[#25A9E0] shadow-[0_4px_20px_rgba(37,169,224,0.3)] transition-all duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25A9E0] ${className}`}
  >
    <ArrowDiag />
    {CTA_LABEL}
  </a>
);

const SectionHeader = ({ heading, intro, onWhite = false }) => (
  <div className="mc-reveal mb-12 md:mb-16">
    <h2 className={`font-medium text-balance ${onWhite ? 'text-[#00060B]' : 'text-white'}`} style={H2_STYLE}>
      {heading}
    </h2>
    {intro ? (
      <p
        className={`mt-5 max-w-3xl text-[18px] md:text-[21px] leading-[1.6] ${
          onWhite ? 'text-[#52525b]' : 'text-[#a1a1aa]'
        }`}
      >
        {intro}
      </p>
    ) : null}
  </div>
);

/**
 * One list for all seven services.
 * Desktop: titles on the left, detail on the right. Every panel sits in the same
 * grid cell, so switching never changes the section height.
 * Mobile: the same markup collapses to an accordion.
 */
const ServiceExplorer = ({ items }) => {
  const [active, setActive] = useState(0);

  const select = (index, button) => {
    const before = button.getBoundingClientRect().top;
    flushSync(() => setActive(index));
    // Mobile: an open panel above just closed — keep the tapped row under the finger.
    const shift = button.getBoundingClientRect().top - before;
    if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: 'instant' });
  };

  return (
    <div className="mc-reveal flex flex-col border-t border-white/15 lg:border-t-0 lg:grid lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16 lg:[grid-template-rows:repeat(7,minmax(0,1fr))]">
      {items.map((service, index) => {
        const isActive = index === active;
        const panelId = `cyber-panel-${service.id}`;

        return (
          <div key={service.id} className="border-b border-white/15 lg:contents">
            <button
              type="button"
              aria-expanded={isActive}
              aria-controls={panelId}
              onClick={(e) => select(index, e.currentTarget)}
              className={`group w-full flex items-center gap-4 md:gap-6 py-5 lg:py-3 text-left bg-transparent transition-colors duration-300 lg:col-start-1 lg:col-span-5 lg:border-b lg:border-white/15 focus-visible:outline-2 focus-visible:outline-[#25A9E0] ${
                index === 0 ? 'lg:border-t' : ''
              } ${isActive ? 'text-white' : 'text-white/60 hover:text-white'}`}
              style={{ gridRow: index + 1, translate: 'none' }}
            >
              <span
                className="shrink-0 w-[2ch] font-medium text-[#25A9E0]"
                style={{ fontSize: 'clamp(16px, 1.55vw, 24px)', letterSpacing: '-0.8px' }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                className="flex-1 font-medium"
                style={{
                  fontSize: 'clamp(18px, 1.6vw, 24px)',
                  lineHeight: '1.2',
                  letterSpacing: '-0.6px',
                }}
              >
                {service.title}
              </span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden
                className={`shrink-0 text-[#25A9E0] transition-[rotate,opacity] duration-300 ${
                  isActive ? 'rotate-180 lg:-rotate-90 opacity-100' : 'lg:-rotate-90 opacity-60 lg:opacity-0 lg:group-hover:opacity-60'
                }`}
              >
                <path
                  d="M2 4.5L7 9.5L12 4.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              id={panelId}
              className={`lg:col-start-6 lg:col-span-7 lg:flex lg:transition-opacity lg:duration-300 ${
                isActive ? 'block lg:opacity-100' : 'hidden lg:invisible lg:opacity-0'
              }`}
              style={{ gridRow: '1 / span 7' }}
            >
              <div className="w-full flex flex-col pb-8 lg:p-8 xl:p-9 lg:rounded-[24px] lg:border lg:border-white/15 lg:bg-[#00060B]">
                <p className="text-white text-[19px] md:text-[23px] leading-[1.45] tracking-[-0.4px] text-pretty">
                  {service.headline}
                </p>

                <h3 className="mt-7 text-[15px] font-medium text-[#25A9E0]">What We Assess</h3>
                <dl className="mt-2">
                  {service.assess.map(([title, detail]) => (
                    <div
                      key={title}
                      className="py-2.5 border-b border-white/10 grid grid-cols-1 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-x-6 gap-y-0.5"
                    >
                      <dt className="text-[17px] font-medium text-white tracking-[-0.3px]">{title}</dt>
                      <dd className="text-[15px] md:text-[16px] text-[#a1a1aa] leading-relaxed">{detail}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 lg:mt-auto lg:pt-7 grid grid-cols-1 sm:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] gap-x-8 gap-y-7">
                  <div>
                    <h3 className="text-[15px] font-medium text-[#25A9E0]">What You Receive</h3>
                    <p className="mt-2 text-[16px] text-white/85 leading-[1.6]">{service.receive}</p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-medium text-[#25A9E0]">Standards We Follow</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {service.frameworks.map((name) => (
                        <li
                          key={name}
                          className="px-3 py-1.5 rounded-[10px] border border-white/15 bg-white/[0.03] text-[15px] font-medium text-white"
                        >
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * Case studies as plain rows. Native <details>, so the browser's find-in-page
 * still reaches the closed ones. The first row starts open.
 */
const CaseStudyList = ({ items }) => (
  <div className="rounded-[24px] border border-[#25A9E0]/35 bg-[#00060B] shadow-[0_0_0_1px_rgba(37,169,224,0.08),0_24px_80px_rgba(37,169,224,0.08)] overflow-hidden">
    {items.map((study, index) => (
      <details
        key={study.title}
        open={index === 0}
        // The page height changes, so the reveal triggers below need new positions.
        onToggle={() => ScrollTrigger.refresh()}
        className="group border-b border-white/12 last:border-b-0 open:bg-[#25A9E0]/[0.06]"
      >
        <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer relative px-5 py-6 md:px-8 md:py-8 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#25A9E0]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-3 pr-10 lg:pr-0 lg:items-center">
            <div className="lg:col-span-7 flex items-center gap-4 md:gap-5">
              <span
                className="shrink-0 font-medium text-[#25A9E0] tabular-nums"
                style={{ fontSize: 'clamp(16px, 1.4vw, 20px)', letterSpacing: '-0.4px' }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-[22px] md:text-[28px] font-medium tracking-[-0.8px] leading-[1.2] text-white">
                {study.title}
              </h3>
            </div>
            <p className="lg:col-span-5 lg:pr-12 text-[15px] md:text-[16px] text-white/75 leading-[1.5]">
              {study.tags.map((tag, i) => (
                <Fragment key={tag}>
                  <span className="inline-block">{i < study.tags.length - 1 ? `${tag} ·` : tag}</span>{' '}
                </Fragment>
              ))}
            </p>
          </div>
          <svg
            width="22"
            height="22"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden
            className="absolute right-5 md:right-8 top-1/2 -translate-y-1/2 text-[#25A9E0] transition-[rotate] duration-300 group-open:rotate-180"
          >
            <path
              d="M2 4.5L7 9.5L12 4.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </summary>
        <dl className="px-5 pb-8 md:px-8 md:pb-10 grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,4fr)] gap-x-12 gap-y-6">
          {[
            ['Challenge', study.challenge],
            ['What We Did', study.approach],
            ['Outcome', study.outcome],
          ].map(([label, text]) => (
            <div key={label} className="rounded-[16px] border border-white/10 bg-white/[0.03] p-5">
              <dt className="text-[15px] font-medium text-[#25A9E0]">{label}</dt>
              <dd className="mt-2 text-[16px] text-white/90 leading-[1.65]">{text}</dd>
            </div>
          ))}
        </dl>
      </details>
    ))}
  </div>
);

const CybersecurityV2 = () => {
  const previewImageRef = useRef(null);
  const pageRef = useRef(null);

  const { hero, showcase, services, team, work, reviews, process, contact } = cybersecurityV2Data;

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray(root.querySelectorAll('.mc-reveal')).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="page-top relative bg-[#030712] min-h-screen text-white overflow-x-clip max-w-[100vw]"
      style={{ fontFamily: 'Switzer, sans-serif' }}
    >
      <Navbar />

      <main>
        <ServiceHero previewImageRef={previewImageRef} {...hero} />
        <ServiceShowcase previewImageRef={previewImageRef} {...showcase} />

        {/* 1. Services */}
        <section id="services" className={`relative z-20 w-full pt-16 pb-20 md:pt-24 md:pb-28 scroll-mt-16 ${SECTION_X}`}>
          <div className={CONTAINER}>
            <div className="mc-reveal mb-12 md:mb-16">
              <h2
                className="font-medium text-white"
                style={{
                  fontSize: 'clamp(36px, 6.5vw, 91px)',
                  lineHeight: '1.13',
                  letterSpacing: 'max(-1.5px, -0.03em)',
                }}
              >
                <span className="block">{services.headingLine1}</span>
                <span className="block">
                  <span className="hidden md:inline invisible whitespace-pre" aria-hidden>
                    {services.headingIndent}
                  </span>
                  {services.headingLine2}
                </span>
              </h2>
              <div className="mt-8 md:mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <p className="text-[#a1a1aa] text-[18px] md:text-[21px] leading-[1.6] max-w-3xl">
                  {services.intro}
                </p>
                <BookButton />
              </div>
            </div>

            <ServiceExplorer items={services.items} />
          </div>
        </section>

        {/* 2. Team and qualifications */}
        <section
          id="team"
          className={`relative z-30 w-full bg-white text-[#00060B] rounded-t-[24px] pt-20 pb-28 md:pt-28 md:pb-36 scroll-mt-16 ${SECTION_X}`}
        >
          <div className={CONTAINER}>
            <SectionHeader heading={team.heading} intro={team.intro} onWhite />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="mc-reveal lg:col-span-5">
                <div className="flex items-center gap-5">
                  <div className="w-[72px] h-[72px] rounded-[18px] bg-[#00060B] text-white text-[24px] font-medium tracking-[-0.5px] flex items-center justify-center shrink-0">
                    {team.lead.initials}
                  </div>
                  <div>
                    <h3 className="text-[28px] md:text-[32px] font-medium tracking-[-1px] leading-[1.1]">
                      {team.lead.name}
                    </h3>
                    <p className="mt-1.5 text-[16px] text-[#3f3f46] leading-snug">
                      {team.lead.title}
                      <span className={`block font-medium ${BLUE_ON_WHITE}`}>{team.lead.role}</span>
                    </p>
                  </div>
                </div>

                <p className="mt-7 text-[17px] md:text-[18px] text-[#3f3f46] leading-[1.7]">{team.lead.bio}</p>

                <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-black/15 pt-7">
                  {team.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-2 text-[16px] text-[#3f3f46] leading-snug">{stat.label}</dt>
                      <dd
                        className="font-medium leading-none tabular-nums"
                        style={{ fontSize: 'clamp(44px, 4.5vw, 64px)', letterSpacing: '-2px' }}
                      >
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-9 rounded-[20px] bg-[#EEF7FC] p-6 md:p-7">
                  <h3 className="text-[17px] font-medium">{team.hallOfFame.title}</h3>
                  <ul className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {team.hallOfFame.names.map((name) => (
                      <li
                        key={name}
                        className="flex h-[60px] items-center justify-center rounded-[12px] bg-white text-[19px] md:text-[21px] font-medium tracking-[-0.5px]"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[16px] text-[#3f3f46] leading-relaxed">{team.hallOfFame.note}</p>
                </div>
              </div>

              <div className="mc-reveal lg:col-span-7 flex flex-col">
                <h3 className="text-[22px] md:text-[26px] font-medium tracking-[-0.6px]">
                  {team.certificationsTitle}
                </h3>
                <div className="mt-5 flex-1 flex flex-col rounded-[20px] border border-black/10 overflow-hidden">
                  <div
                    className={`hidden sm:grid ${CERT_COLUMNS} px-6 py-3.5 bg-[#EEF7FC] text-[15px] font-medium text-[#3f3f46]`}
                    aria-hidden
                  >
                    {team.certificationsColumns.map((label) => (
                      <span key={label}>{label}</span>
                    ))}
                  </div>
                  <ul className="flex-1 grid auto-rows-fr divide-y divide-black/10">
                    {team.certifications.map((cert) => (
                      <li
                        key={cert.name}
                        className={`px-5 py-4 sm:px-6 sm:py-3.5 grid grid-cols-[minmax(0,1fr)_auto] ${CERT_COLUMNS} content-center items-center gap-y-1.5`}
                      >
                        <span className="text-[20px] md:text-[22px] font-medium tracking-[-0.6px] leading-tight">
                          {cert.name}
                        </span>
                        <span className="col-span-2 sm:col-span-1 row-start-2 sm:row-start-auto text-[16px] text-[#3f3f46] leading-snug">
                          {cert.detail}
                        </span>
                        <span className={`text-[15px] font-medium ${BLUE_ON_WHITE}`}>{cert.issuer}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Past work + 4. Client reviews */}
        <div className="relative z-30 w-full bg-[#030712] rounded-t-[24px] -mt-6">
          <section id="work" className={`pt-20 pb-20 md:pt-28 md:pb-28 scroll-mt-16 ${SECTION_X}`}>
            <div className={CONTAINER}>
              <SectionHeader heading={work.heading} intro={work.intro} />

              <ul className="mc-reveal border-t border-white/15">
                {work.projects.map((project) => (
                  <li
                    key={project.title}
                    className="py-7 md:py-8 border-b border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-5 lg:items-center"
                  >
                    <div className="lg:col-span-6">
                      <h3 className="text-[22px] md:text-[28px] font-medium tracking-[-0.8px] leading-[1.2]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[16px] md:text-[17px] text-[#a1a1aa] leading-[1.6] max-w-xl">
                        {project.body}
                      </p>
                    </div>
                    <dl className="lg:col-span-6 grid grid-cols-2 gap-6">
                      {project.results?.map(([value, label]) => (
                        <div key={label} className="flex flex-col-reverse justify-end">
                          <dt className="mt-2 text-[15px] md:text-[16px] text-white/75 leading-snug max-w-[24ch]">
                            {label}
                          </dt>
                          <dd
                            className="font-medium text-[#25A9E0] leading-none tabular-nums"
                            style={{ fontSize: 'clamp(36px, 4vw, 56px)', letterSpacing: '-2px' }}
                          >
                            {value}
                          </dd>
                        </div>
                      ))}
                      {project.platforms ? (
                        <div className="col-span-2">
                          <dt className="sr-only">Platforms reviewed</dt>
                          <dd className="grid grid-cols-3 gap-2.5 sm:gap-3">
                            {project.platforms.map((name) => (
                              <span
                                key={name}
                                className="flex h-[60px] items-center justify-center rounded-[12px] border border-white/15 bg-white/[0.03] px-2 text-center text-[16px] md:text-[18px] font-medium tracking-[-0.3px] leading-tight text-white"
                              >
                                {name}
                              </span>
                            ))}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  </li>
                ))}
              </ul>

              <div className="mt-20 md:mt-28 pt-16 md:pt-20 border-t border-white/15">
                <SectionHeader heading={work.caseStudiesTitle} intro={work.caseStudiesIntro} />
                <div className="mc-reveal">
                  <CaseStudyList items={work.caseStudies} />
                </div>
              </div>

              <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-5">
                {work.research.map((item) => (
                  <article
                    key={item.title}
                    className="mc-reveal rounded-[24px] border border-white/15 bg-[#00060B] p-7 md:p-9 flex flex-col"
                  >
                    <p className="text-[15px] font-medium text-[#25A9E0]">{item.label}</p>
                    <h3 className="mt-3 text-[24px] md:text-[30px] font-medium tracking-[-0.9px] leading-[1.18] text-balance">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-[16px] md:text-[17px] text-[#a1a1aa] leading-[1.65]">{item.body}</p>
                    <div className="mt-auto pt-7">
                      <p className="pt-5 border-t border-white/15 text-[15px] text-white/60">{item.resultLabel}</p>
                      {item.quote ? (
                        <blockquote className="mt-2 text-[17px] md:text-[19px] text-white leading-[1.55]">
                          “{item.quote}”
                        </blockquote>
                      ) : (
                        <p className="mt-2 text-[26px] md:text-[32px] font-medium tracking-[-1px]">{item.result}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              <div className="mc-reveal mt-12 md:mt-14 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
                <p className="text-[20px] md:text-[24px] font-medium tracking-[-0.6px]">{work.ctaText}</p>
                <BookButton />
              </div>
            </div>
          </section>

          <section id="reviews" className={`pt-4 pb-28 md:pb-36 scroll-mt-16 ${SECTION_X}`}>
            <div className={`${CONTAINER} border-t border-white/15 pt-20 md:pt-28`}>
              <SectionHeader heading={reviews.heading} intro={reviews.intro} />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {reviews.items.map((item) => (
                  <figure
                    key={item.org}
                    className="mc-reveal rounded-[24px] border border-white/15 bg-[#00060B] p-7 md:p-9 flex flex-col justify-between"
                  >
                    <blockquote className="text-[17px] md:text-[19px] text-white/90 leading-[1.65]">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-7 pt-5 border-t border-white/15">
                      <div className="text-[17px] font-medium text-white">{item.role}</div>
                      <div className="mt-1 text-[15px] text-[#a1a1aa]">{item.org}</div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* 5. Process and report */}
        <section
          id="process"
          className={`relative z-30 w-full bg-white text-[#00060B] rounded-t-[24px] -mt-6 pt-20 pb-28 md:pt-28 md:pb-36 scroll-mt-16 ${SECTION_X}`}
        >
          <div className={CONTAINER}>
            <SectionHeader heading={process.heading} onWhite />

            <ol className="mc-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-9">
              {process.steps.map((step, index) => (
                <li key={step.title} className="border-t-2 border-[#25A9E0] pt-5">
                  <span className={`text-[17px] font-medium tabular-nums ${BLUE_ON_WHITE}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-[21px] font-medium tracking-[-0.5px] leading-tight">{step.title}</h3>
                  <p className="mt-2.5 text-[16px] text-[#3f3f46] leading-[1.6]">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mc-reveal mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-8">
                <h3 className="text-[26px] md:text-[34px] font-medium tracking-[-1px] leading-tight">
                  {process.reportTitle}
                </h3>
                <dl className="mt-5 border-t border-black/15">
                  {process.report.map(([title, detail]) => (
                    <div
                      key={title}
                      className="py-4 border-b border-black/15 grid grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-6 gap-y-1 items-baseline"
                    >
                      <dt className="text-[18px] md:text-[20px] font-medium tracking-[-0.4px]">{title}</dt>
                      <dd className="text-[16px] text-[#3f3f46] leading-relaxed">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-4 lg:self-end rounded-[24px] bg-[#EEF7FC] p-7 md:p-8">
                <h3 className="text-[21px] font-medium tracking-[-0.5px]">{process.remoteTitle}</h3>
                <p className="mt-3 text-[16px] md:text-[17px] text-[#3f3f46] leading-[1.65]">{process.remote}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. How to reach us */}
        <section
          id="contact"
          className={`relative z-30 w-full bg-[#030712] rounded-t-[24px] -mt-6 py-20 md:py-28 scroll-mt-16 ${SECTION_X}`}
        >
          <div className={`mc-reveal ${CONTAINER} grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16`}>
            <div className="lg:col-span-7">
              <h2 className="font-medium text-white" style={H2_STYLE}>
                <span className="block">{contact.titleLine1}</span>
                <span className="block">{contact.titleLine2}</span>
              </h2>
              <p className="mt-6 text-[18px] md:text-[20px] text-[#a1a1aa] leading-[1.65] max-w-2xl">
                {contact.description}
              </p>
              <BookButton className="mt-8" />

              <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 border-t border-white/15">
                {contact.channels.map((channel) => (
                  <li key={channel.label} className="border-b border-white/15 sm:border-b-0">
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group block py-5 pr-4 no-underline focus-visible:outline-2 focus-visible:outline-[#25A9E0]"
                    >
                      <span className="block text-[15px] text-white/60">{channel.label}</span>
                      <span className="block mt-1 text-[17px] font-medium text-white transition-colors duration-300 group-hover:text-[#25A9E0]">
                        {channel.value}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden lg:block lg:col-span-5">
              <img
                src={contact.imageSrc}
                alt={contact.imageAlt}
                className="block w-full h-auto rounded-[24px] border border-white/10"
                loading="lazy"
                draggable={false}
              />
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default CybersecurityV2;
