import cybersecurityImg from '../../../assets/services/cybersecurity-service.webp';
import cybersecurityCollageImg from '../../../assets/services/collages/cybersecurity.jpg';
import cybersecurityCtaImg from '../../../assets/services/cybersecurity-cta.jpg';

export const CALENDLY_URL = 'https://calendly.com/saarang-markcoders/30min';

export const cybersecurityData = {
  hero: {
    title: 'Cybersecurity',
    subtitle:
      "Security, from a builder's perspective — penetration testing, risk and compliance, cloud review, control validation and SOC maturity.",
    cardTitle: 'Capability Profile',
    cardSubtitle: '100+ engagements · OSCP, CISM, CRTP',
    cardImage: cybersecurityImg,
    cardImageAlt: 'MarkCoders Cybersecurity Services',
  },

  showcase: {
    imageSrc: cybersecurityImg,
    imageAlt: 'MarkCoders Cybersecurity Practice',
  },

  offerings: {
    headingLine1: 'Cybersecurity That',
    headingLine2: 'Secures Real Systems',
    headingIndent: 'Cyber ',
    collageImage: cybersecurityCollageImg,
    collageAlt: 'Cybersecurity Services Overview',
    compactItems: true,
    items: [
      'Vulnerability Assessment & Penetration Testing',
      'Risk Assessment',
      'Compliance Readiness',
      'Configuration Review',
      'Cloud Security Review',
      'Security Control Validation',
      'SOC Maturity Assessment',
    ],
  },

  about: {
    headingLine1: 'Security from the people',
    headingLine2: 'who built the software',
    lead: 'MarkCoders is a software engineering company. Our cybersecurity practice secures what modern teams build — web, mobile, API and cloud — and tests it the way it is actually put together and broken into.',
    whoWeAre:
      'We come from shipping real products — web and mobile applications, SaaS platforms, APIs and cloud. That engineering background is exactly what makes our security work sharp: we know where software bends, because we have built it. Today that same team secures the products other businesses depend on, for clients across many countries, to recognised international standards.',
    pillars: [
      {
        num: '01',
        title: "Builder's DNA",
        description: 'Security led by engineers who ship software',
      },
      {
        num: '02',
        title: 'International',
        description: 'Remote delivery to clients in many countries',
      },
      {
        num: '03',
        title: 'Standards-aligned',
        description: 'OWASP, NIST, ISO, CIS and MITRE ATT&CK',
      },
      {
        num: '04',
        title: 'Evidence-based',
        description: 'Findings are proven and reproducible, not assumed',
      },
    ],
    deliverablesSummary: [
      {
        num: '01',
        category: 'Offensive security',
        detail: 'Penetration testing and vulnerability assessment',
      },
      {
        num: '02',
        category: 'Governance',
        detail: 'Risk and international compliance readiness',
      },
      {
        num: '03',
        category: 'Technical assurance',
        detail: 'Configuration, cloud and control validation',
      },
      {
        num: '04',
        category: 'Operations',
        detail: 'SOC maturity assessment',
      },
    ],
    certifiedBanner:
      'Our consultants hold OSCP, CISM and CRTP, have delivered 100+ engagements across banking, aviation, insurance and government, and hold Hall-of-Fame recognition from BMW, Dell and Huawei.',
  },

  servicesSection: {
    headingLine1: 'Seven services,',
    headingLine2: 'one standard of rigour',
    subtitle:
      'From offensive testing to governance and operations — each service is scoped tightly, run to a recognised framework, and delivered with evidence.',
    services: [
      {
        id: 'vapt',
        number: '01',
        title: 'Vulnerability Assessment & Penetration Testing',
        shortDesc: 'Safe, evidenced exploitation of apps, APIs, mobile and networks',
        headline:
          'Finding the vulnerabilities that matter — exploited safely, proven with evidence, and explained in business terms.',
        glanceStandards: 'OWASP · PTES · NIST 800-115',
        whatWeAssess: [
          {
            title: 'Web applications & APIs',
            detail: 'OWASP Top 10 and ASVS, across the full request surface',
          },
          {
            title: 'Mobile applications',
            detail: 'iOS and Android clients and the APIs behind them',
          },
          {
            title: 'External & internal networks',
            detail: 'Infrastructure, services and segmentation',
          },
          {
            title: 'Auth, access control & logic',
            detail: 'Privilege, IDOR and business-logic abuse',
          },
          {
            title: 'Safe, controlled exploitation',
            detail: 'Confirming real impact without disruption',
          },
        ],
        frameworks: ['OWASP Top 10', 'OWASP ASVS', 'PTES', 'NIST SP 800-115'],
        whatYouReceive:
          'Risk-rated findings with a reproducible proof of concept, CVSS 3.1 scoring, business impact and prioritised remediation — followed by a revalidation that confirms the fixes hold.',
      },
      {
        id: 'risk-assessment',
        number: '02',
        title: 'Risk Assessment',
        shortDesc: 'Where risk really sits, rated and prioritised for treatment',
        headline:
          'Understanding where risk actually sits, so investment goes where it reduces the most exposure.',
        glanceStandards: 'ISO 27005 · NIST 800-30 · RMF',
        whatWeAssess: [
          {
            title: 'Assets & data',
            detail: 'What matters, where it lives and who owns it',
          },
          {
            title: 'Threats & likelihood',
            detail: 'Realistic threat scenarios and probability',
          },
          {
            title: 'Business impact',
            detail: 'Rating each risk by consequence, not guesswork',
          },
          {
            title: 'Existing controls',
            detail: 'What is mitigating risk today, and the residual',
          },
          {
            title: 'Treatment plan',
            detail: 'Prioritised actions with owners and timelines',
          },
        ],
        frameworks: ['ISO 27005', 'NIST SP 800-30', 'NIST RMF'],
        whatYouReceive:
          'A risk register and heat map tied to your business, with a prioritised treatment roadmap that puts budget where it cuts the most risk.',
      },
      {
        id: 'compliance-readiness',
        number: '03',
        title: 'Compliance Readiness',
        shortDesc: 'Gap assessment and a clear path to the standard',
        headline:
          'A clear, evidence-based read of where you stand against the standard — and exactly what it takes to get ready.',
        glanceStandards: 'ISO 27001 · NIST · SOC 2 · HIPAA · GDPR',
        whatWeAssess: [
          {
            title: 'Control-by-control gap',
            detail: 'Assessed against the target standard',
          },
          {
            title: 'Policy, process & evidence',
            detail: 'What is documented, done and provable',
          },
          {
            title: 'Data handling & privacy',
            detail: 'How personal and sensitive data is managed',
          },
          {
            title: 'Technical & org controls',
            detail: 'The safeguards the standard expects',
          },
          {
            title: 'Path to readiness',
            detail: 'Prioritised, sequenced remediation',
          },
        ],
        frameworks: ['ISO 27001', 'NIST CSF / 800-53', 'SOC 2', 'HIPAA', 'GDPR'],
        whatYouReceive:
          'A gap report and readiness roadmap. We prepare you for audit and certification — ISO 27001 certificates are issued only by an accredited body, and HIPAA and GDPR have no certificate, so we deliver readiness, not a false badge.',
      },
      {
        id: 'configuration-review',
        number: '04',
        title: 'Configuration Review',
        shortDesc: 'Systems and devices hardened to the benchmarks',
        headline:
          'Checking that the systems you run are hardened the way the benchmarks say they should be.',
        glanceStandards: 'CIS Benchmarks',
        whatWeAssess: [
          {
            title: 'Operating systems & servers',
            detail: 'Windows and Linux hosts and workstations',
          },
          {
            title: 'Databases & app servers',
            detail: 'Engines, services and middleware',
          },
          {
            title: 'Network devices',
            detail: 'Firewalls, switches and routers',
          },
          {
            title: 'Baseline hardening',
            detail: 'Measured against CIS Benchmarks',
          },
          {
            title: 'Configuration drift',
            detail: 'Gaps that have crept in over time',
          },
        ],
        frameworks: ['CIS Benchmarks', 'Vendor hardening guides'],
        whatYouReceive:
          'A per-system hardening report mapped to CIS controls, with clear, specific remediation steps and a prioritised fix list.',
      },
      {
        id: 'cloud-security-review',
        number: '05',
        title: 'Cloud Security Review',
        shortDesc: 'Cloud posture — identity, data, network, logging',
        headline:
          'Reviewing how your cloud is built and configured — identity, data, network and logging — against the cloud benchmarks.',
        glanceStandards: 'CIS Cloud · Well-Architected · CSA',
        whatWeAssess: [
          {
            title: 'Identity & access',
            detail: 'IAM, roles and least privilege',
          },
          {
            title: 'Storage & data',
            detail: 'Encryption and public-exposure checks',
          },
          {
            title: 'Network & segmentation',
            detail: 'Security groups, boundaries and exposure',
          },
          {
            title: 'Logging & monitoring',
            detail: 'Audit trails, guardrails and alerting',
          },
          {
            title: 'Posture vs benchmarks',
            detail: 'CIS Foundations and Well-Architected',
          },
        ],
        frameworks: ['CIS AWS / Azure / GCP', 'AWS Well-Architected', 'CSA CCM'],
        whatYouReceive:
          'A cloud posture report per account or subscription, with prioritised misconfiguration fixes and guardrails to stop them recurring.',
      },
      {
        id: 'security-control-validation',
        number: '06',
        title: 'Security Control Validation',
        shortDesc: 'Proof your security tools detect and block real attacks',
        headline:
          'Proving your security tools actually detect and block real attacks — not just that they are installed.',
        glanceStandards: 'MITRE ATT&CK · NIST 800-53A',
        whatWeAssess: [
          {
            title: 'Endpoint protection',
            detail: 'EDR, antivirus and host controls',
          },
          {
            title: 'Email & web filtering',
            detail: 'Phishing, payload and content controls',
          },
          {
            title: 'Network controls',
            detail: 'WAF, IPS and perimeter defences',
          },
          {
            title: 'SIEM detection',
            detail: 'Alerting and detection coverage',
          },
          {
            title: 'Tested with ATT&CK',
            detail: 'Real adversary techniques, safely run',
          },
        ],
        frameworks: ['MITRE ATT&CK', 'NIST SP 800-53A'],
        whatYouReceive:
          'A control-effectiveness matrix showing which techniques were detected, blocked or missed — with specific tuning recommendations to close the gaps.',
      },
      {
        id: 'soc-maturity-assessment',
        number: '07',
        title: 'SOC Maturity Assessment',
        shortDesc: 'How capable your security operations really are',
        headline:
          'A structured read of how capable your security operations really are, and where to invest to level up.',
        glanceStandards: 'SOC-CMM · MITRE ATT&CK',
        whatWeAssess: [
          {
            title: 'People, process, technology',
            detail: 'The three pillars of the SOC',
          },
          {
            title: 'Detection & response',
            detail: 'Triage, escalation and incident handling',
          },
          {
            title: 'Use-case coverage',
            detail: 'What you can actually detect today',
          },
          {
            title: 'Threat intel & hunting',
            detail: 'Proactive capability and inputs',
          },
          {
            title: 'Scored on SOC-CMM',
            detail: 'An objective maturity baseline',
          },
        ],
        frameworks: ['SOC-CMM', 'MITRE ATT&CK'],
        whatYouReceive:
          'A maturity scorecard across every SOC domain, with a prioritised, realistic improvement roadmap to raise capability where it counts.',
      },
    ],
  },

  // Feeds directly into the native ServiceFramework stacking-cards component!
  framework: {
    headingLine1: 'A disciplined',
    headingLine2: 'engagement',
    ctaLabel: 'Get in Touch',
    cards: [
      {
        title: 'SCOPE & AUTHORISE',
        number: '01',
        description:
          'Agree targets, rules of engagement, access and emergency contacts. Nothing is tested without signed authorisation.',
        items: [
          'Written authorisation & rules of engagement',
          'Target scope, access & emergency contacts',
          'Cross-border data-handling paperwork',
        ],
      },
      {
        title: 'RECON & ASSESSMENT',
        number: '02',
        description:
          'Map the attack surface and gather the evidence each control and system needs for a complete picture.',
        items: [
          'Attack-surface & architecture mapping',
          'Baseline, policy & control evidence collection',
          'Threat & business-impact context',
        ],
      },
      {
        title: 'TESTING & ANALYSIS',
        number: '03',
        description:
          'Safe, controlled testing. Validate every finding, remove false positives, and rate by real risk and impact.',
        items: [
          'Controlled exploitation with safeguards',
          'Zero false positives — every finding proven',
          'CVSS 3.1 & real business-impact scoring',
        ],
      },
      {
        title: 'REPORTING',
        number: '04',
        description:
          'An executive summary, risk-rated findings with proof, and prioritised, specific remediation guidance.',
        items: [
          'Board-ready executive summary',
          'Reproducible proof of concept per finding',
          'Prioritised fixes mapped to standards',
        ],
      },
      {
        title: 'REVALIDATION',
        number: '05',
        description:
          'Retest the fixes once you have applied them and confirm each issue is genuinely closed.',
        items: [
          'Hands-on verification of applied fixes',
          'Updated closure confirmation',
          'Audit-ready final sign-off',
        ],
      },
    ],
  },

  safeguard: {
    eyebrow: 'AUTHORISED, SAFE, NON-DISRUPTIVE',
    text: 'Testing is only ever carried out under written authorisation and an agreed rules-of-engagement document, with safeguards to protect availability. Cross-border engagements include the client authorisation and data-handling paperwork each jurisdiction expects.',
  },

  deliverables: {
    headingLine1: 'Reports people',
    headingLine2: 'actually act on',
    subtitle:
      'Every engagement ends in a report built to be used — clear enough for the board, specific enough for the engineers.',
    items: [
      {
        num: '01',
        title: 'Executive summary',
        description:
          'Your security posture and the key risks, in plain business language for decision-makers.',
      },
      {
        num: '02',
        title: 'Risk-rated findings',
        description:
          'Every issue with severity, CVSS 3.1, likelihood and business impact — no ambiguity on what matters.',
      },
      {
        num: '03',
        title: 'Proof & evidence',
        description:
          'A reproducible proof of concept for each finding, so nothing is taken on trust.',
      },
      {
        num: '04',
        title: 'Prioritised remediation',
        description:
          'Specific, actionable fixes with suggested owners and sequencing — not generic advice.',
      },
      {
        num: '05',
        title: 'Revalidation',
        description:
          'Confirmation, after your fixes, that each issue is genuinely closed.',
      },
      {
        num: '06',
        title: 'Standards mapping',
        description:
          'Findings mapped to the relevant framework — OWASP, CIS, ATT&CK or the target standard.',
      },
    ],
  },

  standards: {
    headingLine1: 'Recognised methods,',
    headingLine2: 'defensible results',
    subtitle:
      'We work to the standards your auditors, partners and regulators already recognise — so our findings carry weight.',
    items: [
      {
        name: 'OWASP Top 10 / ASVS',
        tag: 'Web & API Security',
        description:
          'Global application security benchmarks defining critical web and API vulnerabilities and verification controls.',
      },
      {
        name: 'PTES',
        tag: 'Penetration Testing',
        description:
          'Penetration Testing Execution Standard covering scoping, recon, vulnerability analysis, safe exploitation, and reporting.',
      },
      {
        name: 'NIST SP 800-115',
        tag: 'Technical Assessment',
        description:
          'Technical methodology for planning and executing hands-on security testing to prove real-world exposure.',
      },
      {
        name: 'ISO 27001 / 27005',
        tag: 'ISMS & Cyber Risk',
        description:
          'International standards for managing information security programs and conducting structured business risk assessments.',
      },
      {
        name: 'NIST CSF / 800-53 / 800-30',
        tag: 'Governance & Controls',
        description:
          'Enterprise cybersecurity framework, security control catalog, and risk-assessment guidance trusted by global auditors.',
      },
      {
        name: 'CIS Benchmarks',
        tag: 'System Hardening',
        description:
          'Consensus-driven secure configuration baselines for hardening servers, databases, endpoints, network devices, and cloud.',
      },
      {
        name: 'MITRE ATT&CK',
        tag: 'Adversary Tactics',
        description:
          'Real-world adversary tactics and techniques knowledge base used to validate detection and blocking coverage.',
      },
      {
        name: 'CSA CCM',
        tag: 'Cloud Controls',
        description:
          'Cloud Security Alliance Cloud Controls Matrix defining core security safeguards across AWS, Azure, and GCP.',
      },
      {
        name: 'SOC-CMM',
        tag: 'SOC Maturity',
        description:
          'Security Operations Center Capability Maturity Model for objectively scoring SOC people, processes, and technology.',
      },
    ],
  },

  whyMarkCoders: {
    headingLine1: 'What sets our',
    headingLine2: 'work apart',
    subtitle:
      'The right security partner for teams who build — recognised methods, proven findings, and reports that drive action.',
    items: [
      {
        number: '01',
        title: "Builder's perspective",
        description:
          'We have shipped real software, so we find the flaws that come from how systems are really built and deployed — not just what a scanner prints.',
      },
      {
        number: '02',
        title: 'Senior-led & certified',
        description:
          'Engagements are run hands-on by offensive-security practitioners holding OSCP, CISM, CRTP, a published CVE, and Hall-of-Fame recognition from BMW, Dell and Huawei.',
      },
      {
        number: '03',
        title: 'Evidence over checklists',
        description:
          "Every finding is proven with a safe, controlled proof of concept and scored by real business impact — never a scanner's guess.",
      },
      {
        number: '04',
        title: 'International delivery',
        description:
          'Delivered remotely to clients across many countries and time zones, backed by the authorisation and data-handling paperwork each jurisdiction expects.',
      },
      {
        number: '05',
        title: 'Standards you can trust',
        description:
          'OWASP, PTES, NIST, ISO, CIS and MITRE ATT&CK — recognised methods that make results repeatable and defensible to auditors and partners.',
      },
      {
        number: '06',
        title: 'Clear, fix-focused reporting',
        description:
          'Risk-rated and prioritised for both engineers and executives — with specific remediation guidance and a revalidation pass confirming issues are closed.',
      },
    ],
  },

  credentials: {
    headingLine1: 'A certified team behind',
    headingLine2: 'every engagement',
    subtitle:
      "Our practice is led by a senior offensive-security consultant and backed by a team carrying the industry's recognised certifications and a real track record of delivery.",
    stats: [
      { value: '100+', label: 'Engagements delivered' },
      { value: '7+', label: 'Years offensive security' },
      { value: '7+', label: 'Certifications held' },
      { value: '3+', label: 'Hall-of-Fame vendors' },
    ],
    certifications: [
      'OSCP · OSCP+',
      'CISM',
      'CRTP',
      'eCTHP',
      'eWPT',
      'CEH Practical',
    ],
    recognition: [
      {
        title: 'Published CVE',
        detail: 'CVE-2025-71028 — a critical SQL-injection vulnerability, responsibly disclosed',
      },
      {
        title: 'Hall of Fame',
        detail: 'Recognised by BMW, Dell and Huawei for responsible vulnerability disclosure',
      },
      {
        title: 'Sector experience',
        detail: 'Banking, aviation, insurance and government engagements across the region',
      },
    ],
    closingNote:
      'Security is only as good as the people doing it — every engagement is led hands-on by senior, certified offensive-security talent, never handed to juniors behind a scanner.',
  },

  leadership: {
    eyebrow: 'Security Leadership',
    headingLine1: 'The people behind',
    headingLine2: 'the security',
    lead: 'Our security practice is led by a senior offensive-security consultant with a published CVE, global Hall-of-Fame recognition, and a track record across banking, fintech, aviation, insurance and government.',
    profile: {
      initials: 'US',
      name: 'Umar Siddiqui',
      title: 'Senior Cybersecurity Consultant',
      role: 'Security Practice Lead',
      experienceLabel: 'Experience',
      experience: '7+ years in offensive security',
      bio: 'A senior offensive-security practitioner with seven-plus years breaking into and hardening critical systems. The work is hands-on across the full attack surface — web, API, mobile and network penetration testing, red-team-style assessment, cloud security reviews and configuration hardening — carried from first scope through safe, evidenced exploitation to clear reporting and revalidation of the fixes. A published vulnerability researcher (CVE-2025-71028) with Hall-of-Fame recognition from BMW, Dell and Huawei, and bug-bounty findings reported to organisations around the world.',
    },
    focusAreas: [
      {
        title: 'Penetration Testing & VAPT',
        detail: 'Web, API, mobile and network — manual and evidence-led',
      },
      {
        title: 'Governance, Risk & Compliance',
        detail: 'SAMA CSF and NCA (ECC, TCC, OSMACC, CCC, DCC); NIST RMF',
      },
      {
        title: 'Cloud Security Reviews',
        detail: 'Huawei Cloud, GCP and OCI — KSA regions',
      },
      {
        title: 'Hardening & Baselines',
        detail: 'Security configuration baselines from CIS, STIG and vendor guides',
      },
    ],
    trackRecord: {
      eyebrow: 'Track Record',
      headingLine1: 'Numbers from real',
      headingLine2: 'delivery',
      subtitle: 'A snapshot of hands-on work delivered across regulated clients in the region.',
      stats: [
        { value: '40+', label: 'Penetration tests led' },
        { value: '120+', label: 'Critical & high findings' },
        { value: '100+', label: 'Security baselines built (MBSS)' },
        { value: '70+', label: 'Technologies hardened & reviewed' },
        { value: '5+', label: 'SAMA / NCA gap assessments' },
        { value: '15+', label: 'Assets risk-assessed' },
      ],
      alsoEyebrow: 'Also on the record',
      also: [
        {
          title: 'Cloud security reviews',
          detail: 'Across Huawei Cloud, GCP and OCI — Saudi regions',
        },
        {
          title: 'Baselines from scratch',
          detail: 'Built from CIS, STIG and vendor whitepapers, including a military client',
        },
        {
          title: 'Pre-sales & proposals',
          detail: '100+ RFPs scoped; technical proposals and BoQs for GRC and VAPT',
        },
      ],
    },
    certifications: {
      eyebrow: 'Certifications',
      headingLine1: 'Credentials that are',
      headingLine2: 'earned by doing',
      subtitle: 'A certification set weighted toward hands-on, practical offensive security.',
      items: [
        {
          name: 'OSCP',
          issuer: 'OffSec',
          detail: 'Hands-on exploitation and manual penetration testing',
        },
        {
          name: 'OSCP+',
          issuer: 'OffSec',
          detail: 'Advanced, continuing offensive-security credential',
        },
        {
          name: 'CISM',
          issuer: 'ISACA',
          detail: 'Information security management and governance',
        },
        {
          name: 'CRTP',
          issuer: 'Altered Security',
          detail: 'Active Directory attack and red teaming',
        },
        {
          name: 'eCTHP',
          issuer: 'INE Security',
          detail: 'Threat hunting and proactive detection',
        },
        {
          name: 'eWPT',
          issuer: 'INE Security',
          detail: 'Web application penetration testing',
        },
        {
          name: 'CEH Practical',
          issuer: 'EC-Council',
          detail: 'Practical ethical hacking and assessment',
        },
      ],
    },
    research: {
      eyebrow: 'Research & Recognition',
      headingLine1: 'Findings global vendors',
      headingLine2: 'have acknowledged',
      subtitle:
        'Original security research and responsible disclosure — recognised by the companies on the receiving end.',
      cveId: 'CVE-2025-71028',
      cveDetail:
        'A critical SQL-injection vulnerability (HiveCFM), discovered, published and responsibly disclosed — a public, verifiable mark of original offensive-security research.',
      hallOfFame: ['BMW', 'Dell', 'Huawei'],
      hallOfFameNote:
        'Acknowledged for responsible disclosure of security vulnerabilities in their products.',
      disclosure: {
        source: 'Responsible disclosure · Exoscale',
        context: 'European cloud provider',
        quote:
          "You found a nice vulnerability with the DNS tool — you were able to create a record on a domain you don't own, when you should not have been able to.",
        note: "A DNS access-control flaw identified and reported to the provider's security team.",
      },
    },
    testimonials: {
      eyebrow: 'Client Proof',
      headingLine1: 'Trusted by the people',
      headingLine2: 'who answer for security',
      subtitle:
        'Recommendations from security and GRC leaders Umar has delivered for. Names withheld by request.',
      items: [
        {
          quote:
            'Umar is a rare talent who combines the technical depth of an expert practitioner with the strategic foresight of a seasoned consultant. He led high-performing teams through intricate security engagements, ensuring every assessment delivered actionable value. His proactive approach to threat simulation and risk mitigation significantly strengthened our defensive frameworks — a dedicated, high-integrity professional who brings clarity to even the most complex challenges.',
          role: 'Chief Information Security Officer',
          org: 'One of the largest capital-markets and trading platforms',
        },
        {
          quote:
            "A dedicated cybersecurity expert with strong technical skills. His ability to find and address risks and vulnerabilities is a key contribution to raising any organisation's security posture. A great team player and a true professional.",
          role: 'GRC Manager',
          org: 'A large insurance company',
        },
        {
          quote:
            'He can tackle any cybersecurity problem with ease — especially vulnerability and penetration testing. We worked together on several projects, and his expertise helped our company immensely. His work ethic and communication stand out, and he adapts easily to any business dynamic. I recommend him without hesitation.',
          role: 'Chief Information Security Officer',
          org: 'A bank',
        },
        {
          quote:
            'It was a real pleasure to work with Umar. His leadership and organisational skills were invaluable to the company. The work at a large fintech is most challenging, and he thrived.',
          role: 'Manager, Cyber Security',
          org: 'One of the largest services companies',
        },
      ],
    },
  },

  cta: {
    eyebrow: "LET'S TALK",
    titleLine1: 'Let us test it before',
    titleLine2: 'someone else does.',
    description:
      'Tell us what you are building or running, and we will scope the right engagement — a focused penetration test, a compliance readiness review, or a full security baseline. A short call is all it takes to start.',
    buttonLabel: 'Book a Security Call',
    buttonHref: CALENDLY_URL,
    imageSrc: cybersecurityCtaImg,
    imageAlt: 'Active perimeter security testing radar',
  },
};
