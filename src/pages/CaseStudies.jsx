import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHero, { HERO_SECTION_CLASS, HERO_INNER_CLASS } from '../components/landing/PageHero';
import TrustSection from '../components/TrustSection';
import WorkAndPlaySection from '../components/WorkAndPlaySection';
import TeamSection from '../components/TeamSection.jsx';

import imgSauced from '../assets/case studies/sauced-1_IwkNFW.webp';
import imgAtlas from '../assets/case studies/atlas-CJvbMeez.jpg';
import imgMeridian from '../assets/case studies/meridian-C0PfNsQw.jpg';
import imgVantage from '../assets/case studies/vantage-hQQo3mBo.jpg';
import imgAura from '../assets/case studies/aura-D94zrlUD.jpg';
import imgDPacific from '../assets/case studies/d-pacific-BJOU6N19.jpg';
import imgEasylife from '../assets/case studies/easylife-BBPFfYkg.jpg';
import imgScanZilla from '../assets/case studies/scanzilla-fTga8FP5.jpg';
import imgNexus from '../assets/case studies/nexus-Clf_NSag.webp';

const CASE_STUDIES = [
  {
    id: 1,
    title: 'Sauced',
    highlight: 'Discover & Share',
    tags: 'Web Design, App Development',
    category: 'Mobile Apps',
    description: 'Full-platform design and mobile app rollout for Sauced — the hot sauce discovery platform connecting 685K+ sauce lovers, brand pros, and event organizers in one fiery experience.',
    image: imgSauced,
    link: '/case-studies/sauced',
  },
  {
    id: 2,
    title: 'Project',
    highlight: 'Atlas',
    tags: 'UI/UX Design, Web Apps',
    category: 'Websites',
    description: 'A fully custom B2B ERP platform that replaced spreadsheets and phone-tag with a unified system — covering interactive quoting, field measurement capture, production tracking, and CRM sync for a specialty manufacturer with a nationwide dealer network.',
    image: imgAtlas,
    link: '/case-studies/project-atlas',
  },
  {
    id: 3,
    title: 'Project',
    highlight: 'Meridian',
    tags: 'App Design, Development',
    category: 'Mobile Apps',
    description: 'Cross-border order fulfillment automation platform that connects e-commerce storefronts, overseas factories, and international shipping providers into one seamless, role-based pipeline.',
    image: imgMeridian,
    link: '/case-studies/project-meridian',
  },
  {
    id: 4,
    title: 'Project',
    highlight: 'Vantage',
    tags: 'Web Development',
    category: 'Web Apps',
    description: 'Automotive inventory automation platform that eliminates manual feed processing, enables self-service dealer configuration, and keeps hundreds of dealership websites in perfect sync — automatically.',
    image: imgVantage,
    link: '/case-studies/project-vantage',
  },
  {
    id: 5,
    title: 'Project',
    highlight: 'Aura',
    tags: 'Web Design, App Development',
    category: 'Websites',
    description: 'A full-stack AI-powered mental wellness mobile app — featuring a voice-first therapy interface, adaptive mood intelligence, and a full suite of personalized mental health tools built entirely in React Native.',
    image: imgAura,
    link: '/case-studies/project-aura',
  },
  {
    id: 6,
    title: 'D-Pacific',
    highlight: 'Distribution',
    tags: 'UI/UX Design, Web Apps',
    category: 'Mobile Apps',
    description: 'A purpose-built distribution ERP for a fast-moving FMCG distributor — covering multi-role dashboards, product & stock management, order tracking, invoicing, and payment collection across a live field sales network.',
    image: imgDPacific,
    link: '/case-studies/d-pacific-distribution',
  },
  {
    id: 7,
    title: 'Easylife Kitchens',
    highlight: 'DQS',
    tags: 'App Design, Development',
    category: 'Web Apps',
    description: 'A Dynamic Quoting & Order Intelligence Platform for South Africa\'s leading kitchen manufacturer — connecting 45+ showrooms, franchise branches, and factory pricing into one seamless system.',
    image: imgEasylife,
    link: '/case-studies/easylife-kitchens-dqs',
  },
  {
    id: 8,
    title: '',
    highlight: 'ScanZilla',
    tags: 'Web Development',
    category: 'Websites',
    description: 'An AI-powered document scanning and data extraction platform that transforms raw documents, receipts, and forms into structured, searchable, and actionable data — eliminating manual data entry at scale.',
    image: imgScanZilla,
    link: '/case-studies/scanzilla',
  },
  {
    id: 9,
    title: 'Project',
    highlight: 'Nexus',
    tags: 'App Design, Development',
    category: 'Mobile Apps',
    description: 'A full-stack project collaboration platform that unifies team communication, file management, structured action tracking, automated escalation, and role-based visibility in one centralized workspace.',
    image: imgNexus,
    link: '/case-studies/project-nexus',
  },
];

const FILTERS = ['All', 'Websites', 'Mobile Apps', 'Web Apps'];

const CaseStudiesHero = () => {
  return (
    <section data-snap-section className={`${HERO_SECTION_CLASS} !pb-0 md:!pb-12`}>
      <div className={HERO_INNER_CLASS}>
        <PageHero
          title="Case Studies"
          subtitle="We work with innovators of all sizes, from startups to industry leaders, to create exceptional products and drive meaningful change."
          layout="split"
          spread
          showDot
          className="md:flex-1"
        />
      </div>
    </section>
  );
};

const CaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredStudies = CASE_STUDIES.filter(study => 
    activeFilter === 'All' || study.category === activeFilter
  );

  return (
    <div className="page-top relative bg-[#030712] min-h-screen text-white overflow-x-hidden max-w-[100vw]">
      <Navbar />
      
      <main className="w-full flex-1">
        <CaseStudiesHero />
        
        {/* Filters Section */}
        <div className="relative z-50 mt-12 md:mt-10 lg:mt-8 mb-12 flex w-fit max-w-[95%] mx-auto flex-nowrap overflow-x-auto items-center justify-start sm:justify-center gap-1 sm:gap-2 rounded-full border border-white/10 bg-[#141414] p-1 sm:p-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {FILTERS.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer rounded-full px-3 sm:px-5 py-2 text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-colors flex-shrink-0 ${
                activeFilter === filter 
                  ? 'bg-[#25a9e0] text-white' 
                  : 'text-white/55 hover:bg-white/5 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid Section */}
        <section className="relative z-0 w-full bg-[#030712] pb-20 sm:pb-28">
          <div className="px-5 sm:px-10 lg:px-16 max-w-[1600px] mx-auto">
            <div className="grid w-full gap-10 sm:gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-14">
              {filteredStudies.map((study, index) => {
                const isLast = index === filteredStudies.length - 1;
                return (
                <article
                  key={study.id}
                  className={`group cursor-pointer ${
                    index % 2 === 0 ? 'md:translate-y-16 lg:translate-y-24' : ''
                  } ${
                    isLast
                      ? ''
                      : 'max-md:border-b max-md:border-white/25 max-md:pb-10'
                  }`}
                >
                  <div className="relative overflow-hidden rounded-2xl bg-[#0A0A0A] sm:rounded-[1.75rem] aspect-[4/3]">
                    {/* Hover Overlay Desktop */}
                    <div className="absolute inset-0 hidden flex-col justify-between bg-black/80 p-8 sm:p-10 lg:flex lg:p-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      <div className="relative z-10 max-w-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h2 className="text-[clamp(1.85rem,3.2vw,2.85rem)] font-bold leading-[1.1] tracking-tight text-white">
                          {study.title} <span className="text-[#25a9e0]">{study.highlight}</span>
                        </h2>
                        <p className="mt-5 line-clamp-4 text-xl leading-relaxed text-white/70 sm:text-2xl">
                          {study.description}
                        </p>
                      </div>
                      <Link className="relative z-10 mt-8 inline-flex w-fit items-center rounded-full bg-white px-7 py-3.5 text-base font-semibold text-black transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#25a9e0] hover:text-white translate-y-4 group-hover:translate-y-0" to={study.link}>
                        View Case Study
                      </Link>
                    </div>
                    <img src={study.image} alt={study.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  
                  {/* Text — mobile: equal margin under image + above CTA */}
                  <div className="mt-5 px-0.5 sm:mt-5 sm:px-1">
                    <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {study.title}{' '}
                      <span className="text-[#25a9e0]">{study.highlight}</span>
                    </h3>
                    <p className="mt-1 text-sm text-white/55 sm:mt-1.5 sm:text-base">
                      {study.tags}
                    </p>
                    <p className="mt-2 line-clamp-3 text-base leading-relaxed text-white/70 lg:hidden">
                      {study.description}
                    </p>
                    <Link
                      className="mt-5 inline-flex items-center rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#25a9e0] hover:text-white lg:hidden"
                      to={study.link}
                    >
                      View Case Study
                    </Link>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </section>
        
        <TeamSection roundedTop={true} />
        <WorkAndPlaySection />
        <TrustSection />
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudies;
