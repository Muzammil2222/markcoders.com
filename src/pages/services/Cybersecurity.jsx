import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../../components/Navbar';
import ServiceHero from '../../components/service-page/ServiceHero';
import ServiceShowcase from '../../components/service-page/ServiceShowcase';
import ServiceOfferings from '../../components/service-page/ServiceOfferings';
import ServiceFramework from '../../components/service-page/ServiceFramework';
import Footer from '../../components/Footer';
import { cybersecurityData, CALENDLY_URL } from './data/cybersecurity';

gsap.registerPlugin(ScrollTrigger);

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

const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0 text-[#25A9E0]"
    aria-hidden
  >
    <path
      d="M3 8.5L6.5 12L13 4.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ServiceDetailPanel = ({ service }) => (
  <div className="rounded-[24px] border border-white/15 bg-[#00060B] p-6 sm:p-8 lg:p-12">
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
      <div>
        <div className="flex items-center gap-3 mb-3">
          <span
            className="text-[#25A9E0] font-medium"
            style={{ fontSize: 'clamp(20px, 2vw, 26px)', letterSpacing: '-1px' }}
          >
            {service.number}
          </span>
          <span className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium">
            Service Scope
          </span>
        </div>
        <h3
          className="text-white font-medium"
          style={{
            fontSize: 'clamp(28px, 3.4vw, 44px)',
            lineHeight: '1.1',
            letterSpacing: '-1.5px',
          }}
        >
          {service.title}
        </h3>
        <p className="mt-4 text-[#a1a1aa] text-[17px] md:text-[20px] leading-[1.6] max-w-2xl">
          {service.headline}
        </p>
      </div>

      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 px-6 py-3 rounded-[14px] text-[16px] font-medium text-white w-fit shrink-0 no-underline transition-all duration-300 hover:scale-105"
        style={{
          background: '#25A9E0',
          boxShadow: '0 4px 20px rgba(37, 169, 224, 0.3)',
        }}
      >
        <ArrowDiag />
        Get in Touch
      </a>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-8">
      {/* Left: What We Assess */}
      <div className="lg:col-span-7">
        <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-5">
          What We Assess
        </div>
        <ul className="border-t border-white/15">
          {service.whatWeAssess.map((item) => (
            <li
              key={item.title}
              className="py-4 sm:py-5 border-b border-white/15 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6"
            >
              <span className="text-[18px] md:text-[20px] font-medium text-white tracking-[-0.5px] shrink-0">
                {item.title}
              </span>
              <span className="text-[15px] md:text-[16px] text-[#a1a1aa] sm:text-right leading-relaxed">
                {item.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Frameworks & What You Receive */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-8">
        <div>
          <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-5">
            Frameworks & Standards
          </div>
          <div className="flex flex-wrap gap-2.5">
            {service.frameworks.map((fw) => (
              <span
                key={fw}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[12px] border border-white/15 bg-white/[0.03] text-[15px] font-medium text-white"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#25A9E0]" />
                {fw}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[20px] border border-white/15 bg-white/[0.03] p-6 sm:p-7">
          <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-3">
            What You Receive
          </div>
          <p className="text-[16px] md:text-[18px] text-white/85 leading-[1.65]">
            {service.whatYouReceive}
          </p>
        </div>
      </div>
    </div>
  </div>
);

const Cybersecurity = () => {
  const previewImageRef = useRef(null);
  const pageRef = useRef(null);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  const {
    hero,
    showcase,
    offerings,
    about,
    servicesSection,
    framework,
    safeguard,
    deliverables,
    standards,
    whyMarkCoders,
    credentials,
    leadership,
    cta,
  } = cybersecurityData;

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray(root.querySelectorAll('.mc-reveal'));
      blocks.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const activeService = servicesSection.services[activeServiceIndex];

  return (
    <div
      ref={pageRef}
      className="page-top relative bg-[#030712] min-h-screen text-white overflow-x-clip max-w-[100vw]"
      style={{ fontFamily: 'Switzer, sans-serif' }}
    >
      <Navbar />

      <main>
        {/* 1. Native ServiceHero + ServiceShowcase (identical to Web/App/UIUX pages with scroll morph) */}
        <ServiceHero previewImageRef={previewImageRef} {...hero} />
        <ServiceShowcase previewImageRef={previewImageRef} {...showcase} />

        {/* 2. Native ServiceOfferings (7 Cybersecurity Services with MarkCoders staggered typography) */}
        <ServiceOfferings {...offerings} />

        {/* 3. About MarkCoders Cybersecurity & Builder's DNA (Dark Editorial Section) */}
        <section className="relative z-20 w-full bg-[#030712] text-white py-20 md:py-28 px-6 md:px-10 lg:px-16 border-t border-white/10">
          <div className="max-w-[1400px] mx-auto">
            <div className="mc-reveal max-w-4xl mb-14 md:mb-20">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                About MarkCoders Cybersecurity
              </div>
              <h2
                className="font-medium text-white"
                style={{
                  fontSize: 'clamp(34px, 5.2vw, 72px)',
                  lineHeight: '1.08',
                  letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                }}
              >
                {about.headingLine1}
                <br />
                <span className="text-[#25A9E0]">{about.headingLine2}</span>
              </h2>
              <p className="mt-6 text-[#a1a1aa] text-[18px] md:text-[22px] leading-[1.6] max-w-3xl">
                {about.lead}
              </p>
            </div>

            <div className="mc-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left: Who We Are + What We Deliver */}
              <div className="lg:col-span-6 space-y-12">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 pb-3 border-b border-white/15 mb-5">
                    Who We Are
                  </h3>
                  <p className="text-[17px] md:text-[19px] text-white/85 leading-[1.7]">
                    {about.whoWeAre}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 pb-3 border-b border-white/15 mb-2">
                    What We Deliver
                  </h3>
                  <ul>
                    {about.deliverablesSummary.map((item) => (
                      <li
                        key={item.num}
                        className="py-5 border-b border-white/15 flex items-baseline gap-5"
                      >
                        <span className="text-[#25A9E0] font-medium text-[18px] tracking-[-1px] shrink-0">
                          {item.num}
                        </span>
                        <p className="text-[17px] md:text-[19px] text-white/85 leading-snug">
                          <span className="text-white font-medium">{item.category}</span>
                          {' — '}
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: 4 DNA Cards + Certified Proof Strip */}
              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {about.pillars.map((pillar) => (
                    <div
                      key={pillar.num}
                      className="rounded-[20px] border border-white/15 bg-[#00060B] p-7 flex flex-col justify-between min-h-[176px]"
                    >
                      <span className="text-[#25A9E0] font-medium text-[18px] tracking-[-1px]">
                        {pillar.num}
                      </span>
                      <div className="mt-6">
                        <h4 className="text-[22px] font-medium text-white tracking-[-0.5px]">
                          {pillar.title}
                        </h4>
                        <p className="mt-2 text-[15px] text-[#a1a1aa] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-[20px] border border-[#25A9E0]/35 bg-[#00060B] p-7">
                  <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-2.5">
                    A Certified Team · 100+ Engagements
                  </div>
                  <p className="text-[16px] md:text-[17px] text-white/85 leading-[1.65]">
                    {about.certifiedBanner}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Seven Services Deep Dive (Interactive Editorial Scope Explorer) */}
        <section
          id="cyber-services"
          className="relative z-20 w-full bg-[#030712] text-white py-20 md:py-28 px-6 md:px-10 lg:px-16 border-t border-white/10 scroll-mt-24"
        >
          <div className="max-w-[1400px] mx-auto">
            <div className="mc-reveal max-w-3xl mb-12 md:mb-16">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                01 · Detailed Service Scope
              </div>
              <h2
                className="font-medium text-white"
                style={{
                  fontSize: 'clamp(34px, 5.2vw, 72px)',
                  lineHeight: '1.08',
                  letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                }}
              >
                {servicesSection.headingLine1}{' '}
                <span className="text-[#25A9E0]">{servicesSection.headingLine2}</span>
              </h2>
              <p className="mt-5 text-[#a1a1aa] text-[18px] md:text-[21px] leading-[1.6]">
                {servicesSection.subtitle}
              </p>
            </div>

            {/* 7-Service Selector Pills */}
            <div className="mc-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
              {servicesSection.services.map((svc, idx) => {
                const isSelected = idx === activeServiceIndex;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setActiveServiceIndex(idx)}
                    className={`text-left rounded-[16px] p-5 border transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#00060B] border-[#25A9E0] shadow-[0_0_24px_rgba(37,169,224,0.18)]'
                        : 'bg-[#00060B]/60 border-white/15 hover:border-white/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[#25A9E0] font-medium text-sm tracking-[-0.5px]">
                        {svc.number}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.12em] text-white/45 truncate">
                        {svc.glanceStandards.split(' · ')[0]}
                      </span>
                    </div>
                    <div className="text-[17px] font-medium text-white tracking-[-0.4px] leading-snug">
                      {svc.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detail Panel */}
            <ServiceDetailPanel service={activeService} />
          </div>
        </section>

        {/* 5. Native ServiceFramework (White rounded-top sheet + sticky heading + 5 stacking engagement cards!) */}
        <ServiceFramework {...framework} />

        {/* 6. Continuation on White Canvas: Safeguard, Deliverables & Recognised Standards */}
        <section className="relative z-30 w-full bg-white text-[#00060B] pb-24 md:pb-32 px-6 md:px-10 lg:px-16">
          <div className="max-w-[1400px] mx-auto space-y-24 md:space-y-32">
            {/* Safeguard Callout */}
            <div className="mc-reveal rounded-[24px] bg-[#030712] text-white p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-3">
                  {safeguard.eyebrow}
                </div>
                <p className="text-[18px] md:text-[21px] text-white/85 leading-[1.6]">
                  {safeguard.text}
                </p>
              </div>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-[14px] text-[16px] font-medium text-white w-fit shrink-0 no-underline transition-all duration-300 hover:scale-105"
                style={{
                  background: '#25A9E0',
                  boxShadow: '0 4px 20px rgba(37, 169, 224, 0.3)',
                }}
              >
                <ArrowDiag />
                Get in Touch
              </a>
            </div>

            {/* Deliverables: Reports people actually act on */}
            <div className="mc-reveal">
              <div className="max-w-3xl mb-12 md:mb-16">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                  Deliverables
                </div>
                <h2
                  className="font-medium text-[#00060B]"
                  style={{
                    fontSize: 'clamp(34px, 5vw, 68px)',
                    lineHeight: '1.08',
                    letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                  }}
                >
                  {deliverables.headingLine1}{' '}
                  <span className="text-[#25A9E0]">{deliverables.headingLine2}</span>
                </h2>
                <p className="mt-5 text-[#52525b] text-[18px] md:text-[21px] leading-[1.6]">
                  {deliverables.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {deliverables.items.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-[24px] bg-white p-8 flex flex-col justify-between min-h-[210px]"
                    style={{
                      boxShadow: '0px 0px 13px 0px rgba(140, 140, 140, 0.22)',
                    }}
                  >
                    <span className="text-[#25A9E0] font-semibold text-[22px] tracking-[-1px]">
                      {item.num}
                    </span>
                    <div className="mt-6">
                      <h3 className="text-[22px] font-semibold text-[#00060B] tracking-[-0.5px]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[16px] text-[#3f3f46] leading-[1.6]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Standards & Frameworks (9 International Standards) */}
            <div className="mc-reveal">
              <div className="max-w-3xl mb-12 md:mb-16">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                  Standards & Frameworks
                </div>
                <h2
                  className="font-medium text-[#00060B]"
                  style={{
                    fontSize: 'clamp(34px, 5vw, 68px)',
                    lineHeight: '1.08',
                    letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                  }}
                >
                  {standards.headingLine1}{' '}
                  <span className="text-[#25A9E0]">{standards.headingLine2}</span>
                </h2>
                <p className="mt-5 text-[#52525b] text-[18px] md:text-[21px] leading-[1.6]">
                  {standards.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {standards.items.map((fw) => (
                  <div
                    key={fw.name}
                    className="group rounded-[20px] p-7 bg-white border border-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#25A9E0] hover:bg-[#25A9E0]/[0.05] hover:shadow-[0_14px_34px_rgba(37,169,224,0.16)] flex flex-col justify-start"
                    style={{
                      boxShadow: '0px 0px 13px 0px rgba(140, 140, 140, 0.16)',
                    }}
                  >
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#25A9E0] mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#25A9E0]" />
                      {fw.tag}
                    </span>
                    <div className="text-[21px] font-semibold text-[#00060B] group-hover:text-[#25A9E0] transition-colors tracking-[-0.5px]">
                      {fw.name}
                    </div>
                    <p className="mt-2.5 text-[15px] text-[#3f3f46] leading-[1.6]">
                      {fw.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Dark Sheet Return: Qualifications, Credentials & Why MarkCoders */}
        <section className="relative z-30 w-full bg-[#030712] text-white py-24 md:py-32 px-6 md:px-10 lg:px-16 rounded-t-[24px] -mt-6">
          <div className="max-w-[1400px] mx-auto space-y-24 md:space-y-32">
            {/* Credentials & Qualifications */}
            <div className="mc-reveal">
              <div className="max-w-3xl mb-14">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                  Our Team & Credentials
                </div>
                <h2
                  className="font-medium text-white"
                  style={{
                    fontSize: 'clamp(34px, 5.2vw, 72px)',
                    lineHeight: '1.08',
                    letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                  }}
                >
                  {credentials.headingLine1}{' '}
                  <span className="text-[#25A9E0]">{credentials.headingLine2}</span>
                </h2>
                <p className="mt-5 text-[#a1a1aa] text-[18px] md:text-[21px] leading-[1.6]">
                  {credentials.subtitle}
                </p>
              </div>

              {/* 4 Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                {credentials.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[20px] border border-white/15 bg-[#00060B] p-7"
                  >
                    <div
                      className="font-medium text-[#25A9E0] leading-none"
                      style={{ fontSize: 'clamp(40px, 4.5vw, 60px)', letterSpacing: '-2px' }}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-3 text-[15px] md:text-[16px] text-white/75">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Certifications + Research & Recognition */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-6">
                  <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] pb-3 border-b border-white/15 mb-5">
                    Certifications Across The Team
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {credentials.certifications.map((cert) => (
                      <div
                        key={cert}
                        className="rounded-[14px] border border-white/15 bg-[#00060B] px-5 py-4 flex items-center gap-3"
                      >
                        <CheckIcon />
                        <span className="text-[17px] font-medium text-white tracking-[-0.3px]">
                          {cert}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] pb-3 border-b border-white/15 mb-5">
                    Research & Recognition
                  </h3>
                  <div className="space-y-3.5">
                    {credentials.recognition.map((rec) => (
                      <div
                        key={rec.title}
                        className="rounded-[14px] border border-white/15 bg-[#00060B] px-6 py-4"
                      >
                        <div className="text-[17px] font-medium text-white">{rec.title}</div>
                        <p className="mt-1 text-[15px] text-[#a1a1aa] leading-relaxed">
                          {rec.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-[20px] border border-white/15 bg-[#00060B] px-7 py-6">
                <p className="text-[16px] md:text-[18px] italic text-white/85 leading-relaxed">
                  “{credentials.closingNote}”
                </p>
              </div>
            </div>

            {/* Security leadership profile from the client capability brief */}
            <div className="mc-reveal">
              <div className="max-w-3xl mb-14">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                  {leadership.eyebrow}
                </div>
                <h2
                  className="font-medium text-white"
                  style={{
                    fontSize: 'clamp(34px, 5.2vw, 72px)',
                    lineHeight: '1.08',
                    letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                  }}
                >
                  {leadership.headingLine1}{' '}
                  <span className="text-[#25A9E0]">{leadership.headingLine2}</span>
                </h2>
                <p className="mt-5 text-[#a1a1aa] text-[18px] md:text-[21px] leading-[1.6]">
                  {leadership.lead}
                </p>
              </div>

              <div className="rounded-[24px] border border-white/15 bg-[#00060B] p-6 sm:p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 pb-8 border-b border-white/15">
                  <div className="lg:w-[300px] shrink-0">
                    <div className="w-16 h-16 rounded-[16px] bg-[#25A9E0] text-white text-[22px] font-medium tracking-[-0.5px] flex items-center justify-center">
                      {leadership.profile.initials}
                    </div>
                    <h3 className="mt-6 text-[32px] font-medium text-white tracking-[-1px] leading-none">
                      {leadership.profile.name}
                    </h3>
                    <p className="mt-3 text-[17px] text-white/85">{leadership.profile.title}</p>
                    <p className="mt-1 text-[15px] uppercase tracking-[0.14em] text-[#25A9E0]">
                      {leadership.profile.role}
                    </p>
                    <div className="mt-6 rounded-[14px] border border-white/15 px-5 py-4">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#25A9E0]">
                        {leadership.profile.experienceLabel}
                      </div>
                      <div className="mt-1.5 text-[16px] text-white">{leadership.profile.experience}</div>
                    </div>
                  </div>
                  <p className="text-[17px] md:text-[19px] text-white/85 leading-[1.7]">
                    {leadership.profile.bio}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8">
                  {leadership.focusAreas.map((area, index) => (
                    <div
                      key={area.title}
                      className="rounded-[16px] border border-white/15 bg-white/[0.03] p-6"
                    >
                      <div className="text-[#25A9E0] font-medium text-sm tracking-[-0.4px] mb-3">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <h4 className="text-[18px] font-medium text-white tracking-[-0.4px]">
                        {area.title}
                      </h4>
                      <p className="mt-2 text-[15px] text-[#a1a1aa] leading-relaxed">{area.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mc-reveal">
              <div className="max-w-3xl mb-14">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                  {leadership.trackRecord.eyebrow}
                </div>
                <h2
                  className="font-medium text-white"
                  style={{
                    fontSize: 'clamp(34px, 5.2vw, 72px)',
                    lineHeight: '1.08',
                    letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                  }}
                >
                  {leadership.trackRecord.headingLine1}{' '}
                  <span className="text-[#25A9E0]">{leadership.trackRecord.headingLine2}</span>
                </h2>
                <p className="mt-5 text-[#a1a1aa] text-[18px] md:text-[21px] leading-[1.6]">
                  {leadership.trackRecord.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {leadership.trackRecord.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[20px] border border-white/15 bg-[#00060B] p-7"
                  >
                    <div
                      className="font-medium text-[#25A9E0] leading-none"
                      style={{ fontSize: 'clamp(36px, 4vw, 56px)', letterSpacing: '-2px' }}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-3 text-[15px] md:text-[16px] text-white/75">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-[20px] border border-white/15 bg-[#00060B] p-6 sm:p-8">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-5">
                  {leadership.trackRecord.alsoEyebrow}
                </div>
                <ul>
                  {leadership.trackRecord.also.map((item) => (
                    <li
                      key={item.title}
                      className="py-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-8"
                    >
                      <span className="text-[17px] md:text-[18px] font-medium text-white shrink-0">
                        {item.title}
                      </span>
                      <span className="text-[15px] md:text-[16px] text-[#a1a1aa] sm:text-right leading-relaxed">
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mc-reveal">
              <div className="max-w-3xl mb-14">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                  {leadership.certifications.eyebrow}
                </div>
                <h2
                  className="font-medium text-white"
                  style={{
                    fontSize: 'clamp(34px, 5.2vw, 72px)',
                    lineHeight: '1.08',
                    letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                  }}
                >
                  {leadership.certifications.headingLine1}{' '}
                  <span className="text-[#25A9E0]">{leadership.certifications.headingLine2}</span>
                </h2>
                <p className="mt-5 text-[#a1a1aa] text-[18px] md:text-[21px] leading-[1.6]">
                  {leadership.certifications.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {leadership.certifications.items.map((cert) => (
                  <div
                    key={cert.name}
                    className="rounded-[20px] border border-white/15 bg-[#00060B] p-7 flex flex-col justify-between min-h-[180px]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#25A9E0]">
                        Certified
                      </span>
                      <span className="text-[13px] text-white/55">{cert.issuer}</span>
                    </div>
                    <div className="mt-8">
                      <h3 className="text-[26px] font-medium text-white tracking-[-0.8px]">{cert.name}</h3>
                      <p className="mt-2 text-[15px] text-[#a1a1aa] leading-relaxed">{cert.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mc-reveal">
              <div className="max-w-3xl mb-14">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                  {leadership.research.eyebrow}
                </div>
                <h2
                  className="font-medium text-white"
                  style={{
                    fontSize: 'clamp(34px, 5.2vw, 72px)',
                    lineHeight: '1.08',
                    letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                  }}
                >
                  {leadership.research.headingLine1}{' '}
                  <span className="text-[#25A9E0]">{leadership.research.headingLine2}</span>
                </h2>
                <p className="mt-5 text-[#a1a1aa] text-[18px] md:text-[21px] leading-[1.6]">
                  {leadership.research.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 rounded-[20px] border border-[#25A9E0]/35 bg-[#00060B] p-7 sm:p-8">
                  <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-3">
                    Published CVE
                  </div>
                  <div className="text-[28px] md:text-[34px] font-medium text-white tracking-[-1px]">
                    {leadership.research.cveId}
                  </div>
                  <p className="mt-4 text-[16px] md:text-[17px] text-white/85 leading-[1.65]">
                    {leadership.research.cveDetail}
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-[20px] border border-white/15 bg-[#00060B] p-7 sm:p-8 flex flex-col justify-between">
                  <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-5">
                    Hall of Fame
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {leadership.research.hallOfFame.map((name) => (
                      <span
                        key={name}
                        className="px-4 py-2.5 rounded-[12px] border border-white/15 text-[16px] font-medium tracking-[0.08em] uppercase text-white"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                  <p className="mt-6 text-[15px] text-[#a1a1aa] leading-relaxed">
                    {leadership.research.hallOfFameNote}
                  </p>
                </div>

                <div className="lg:col-span-12 rounded-[20px] border border-white/15 bg-[#00060B] p-7 sm:p-8">
                  <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                    {leadership.research.disclosure.source}
                    <span className="text-white/40"> · {leadership.research.disclosure.context}</span>
                  </div>
                  <p className="text-[18px] md:text-[22px] italic text-white leading-[1.55]">
                    “{leadership.research.disclosure.quote}”
                  </p>
                  <p className="mt-4 text-[15px] text-[#a1a1aa] leading-relaxed">
                    {leadership.research.disclosure.note}
                  </p>
                </div>
              </div>
            </div>

            <div className="mc-reveal">
              <div className="max-w-3xl mb-14">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                  {leadership.testimonials.eyebrow}
                </div>
                <h2
                  className="font-medium text-white"
                  style={{
                    fontSize: 'clamp(34px, 5.2vw, 72px)',
                    lineHeight: '1.08',
                    letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                  }}
                >
                  {leadership.testimonials.headingLine1}{' '}
                  <span className="text-[#25A9E0]">{leadership.testimonials.headingLine2}</span>
                </h2>
                <p className="mt-5 text-[#a1a1aa] text-[18px] md:text-[21px] leading-[1.6]">
                  {leadership.testimonials.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {leadership.testimonials.items.map((item) => (
                  <figure
                    key={item.org + item.role}
                    className="h-full rounded-[20px] border border-white/15 bg-[#00060B] p-7 sm:p-8 flex flex-col justify-between"
                  >
                    <blockquote className="text-[16px] md:text-[18px] text-white/90 leading-[1.65]">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-6 pt-5 border-t border-white/15">
                      <div className="text-[16px] font-medium text-white">{item.role}</div>
                      <div className="mt-1 text-[14px] text-[#a1a1aa]">{item.org}</div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Why MarkCoders / Our Approach */}
            <div className="mc-reveal">
              <div className="max-w-3xl mb-14">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                  Our Approach & Why MarkCoders
                </div>
                <h2
                  className="font-medium text-white"
                  style={{
                    fontSize: 'clamp(34px, 5.2vw, 72px)',
                    lineHeight: '1.08',
                    letterSpacing: 'clamp(-1.5px, -0.22vw, -3px)',
                  }}
                >
                  {whyMarkCoders.headingLine1}{' '}
                  <span className="text-[#25A9E0]">{whyMarkCoders.headingLine2}</span>
                </h2>
                <p className="mt-5 text-[#a1a1aa] text-[18px] md:text-[21px] leading-[1.6]">
                  {whyMarkCoders.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {whyMarkCoders.items.map((item) => (
                  <div
                    key={item.number}
                    className="rounded-[20px] border border-white/15 bg-[#00060B] p-8 flex flex-col justify-start"
                  >
                    <span className="text-[#25A9E0] font-medium text-[22px] tracking-[-1px] mb-5">
                      {item.number}
                    </span>
                    <h3 className="text-[22px] font-medium text-white tracking-[-0.5px]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] md:text-[16px] text-[#a1a1aa] leading-[1.65]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clear Final CTA */}
            <div className="mc-reveal rounded-[28px] border border-white/20 bg-[#00060B] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
              <div
                className="absolute -right-24 -top-24 w-96 h-96 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(37,169,224,0.2) 0%, transparent 70%)',
                }}
              />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
                <div className="lg:col-span-7">
                  <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#25A9E0] mb-4">
                    {cta.eyebrow}
                  </div>
                  <h2
                    className="font-medium text-white"
                    style={{
                      fontSize: 'clamp(36px, 5vw, 68px)',
                      lineHeight: '1.05',
                      letterSpacing: 'clamp(-1.5px, -0.25vw, -3.2px)',
                    }}
                  >
                    {cta.titleLine1}
                    <br />
                    <span className="text-[#25A9E0]">{cta.titleLine2}</span>
                  </h2>
                  <p className="mt-6 text-[18px] md:text-[20px] text-[#a1a1aa] leading-[1.65] max-w-2xl">
                    {cta.description}
                  </p>
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                      href={cta.buttonHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-7 py-4 rounded-[14px] text-[17px] font-medium text-white no-underline transition-all duration-300 hover:scale-105"
                      style={{
                        background: '#25A9E0',
                        boxShadow: '0 4px 20px rgba(37, 169, 224, 0.35)',
                      }}
                    >
                      <ArrowDiag />
                      {cta.buttonLabel}
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative rounded-[20px] overflow-hidden border border-white/10 bg-[#00060B] shadow-[0_0_50px_rgba(37,169,224,0.12)]">
                    <img
                      src={cta.imageSrc}
                      alt={cta.imageAlt}
                      className="block w-full h-auto object-cover"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Native Shared Closing Sections */}
        <Footer />
      </main>
    </div>
  );
};

export default Cybersecurity;
