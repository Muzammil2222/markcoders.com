import cybersecurityImg from '../../../assets/services/cybersecurity-service.webp';
import cybersecurityCtaImg from '../../../assets/services/cybersecurity-cta.jpg';

/*
 * Revised Cybersecurity page. Section order:
 *   services → team → past work → client reviews → process → contact
 *
 * Each fact lives in ONE place. Before adding a line here, check that the same
 * point (certifications, Hall of Fame, frameworks…) is not already made below.
 */

export const CALENDLY_URL = 'https://calendly.com/saarang-markcoders/30min';
export const CTA_LABEL = 'Book a Security Call';

export const cybersecurityV2Data = {
  hero: {
    title: 'Cybersecurity',
    subtitle:
      'Penetration testing, compliance readiness and cloud security reviews from the engineers who build software.',
    cardTitle: 'Certified Security Team',
    cardSubtitle: '100+ engagements · OSCP, CISM, CRTP',
    cardImage: cybersecurityImg,
    cardImageAlt: 'MarkCoders Cybersecurity Services',
  },

  showcase: {
    imageSrc: cybersecurityImg,
    imageAlt: 'MarkCoders Cybersecurity Practice',
  },

  services: {
    headingLine1: 'Cybersecurity That',
    headingLine2: 'Secures Real Systems',
    headingIndent: 'Cyber ',
    intro:
      'MarkCoders is a software engineering company. We ship web and mobile apps, SaaS platforms, APIs and cloud, so we know where software bends. Our security practice tests it the way it is really put together and broken into.',
    items: [
      {
        id: 'vapt',
        title: 'Vulnerability Assessment & Penetration Testing',
        headline:
          'Finding the vulnerabilities that matter: exploited safely, proven with evidence, and explained in business terms.',
        assess: [
          ['Web applications & APIs', 'OWASP Top 10 and ASVS, across the full request surface'],
          ['Mobile applications', 'iOS and Android clients and the APIs behind them'],
          ['External & internal networks', 'Infrastructure, services and segmentation'],
          ['Auth, access control & logic', 'Privilege, IDOR and business-logic abuse'],
          ['Safe, controlled exploitation', 'Confirming real impact without disruption'],
        ],
        frameworks: ['OWASP Top 10', 'OWASP ASVS', 'PTES', 'NIST SP 800-115'],
        receive:
          'Risk-rated findings with a reproducible proof of concept, CVSS 3.1 scoring, business impact and prioritised remediation, then a retest that confirms the fixes hold.',
      },
      {
        id: 'risk-assessment',
        title: 'Risk Assessment',
        headline:
          'Understanding where risk actually sits, so investment goes where it reduces the most exposure.',
        assess: [
          ['Assets & data', 'What matters, where it lives and who owns it'],
          ['Threats & likelihood', 'Realistic threat scenarios and probability'],
          ['Business impact', 'Rating each risk by consequence, not guesswork'],
          ['Existing controls', 'What is mitigating risk today, and the residual'],
          ['Treatment plan', 'Prioritised actions with owners and timelines'],
        ],
        frameworks: ['ISO 27005', 'NIST SP 800-30', 'NIST RMF'],
        receive:
          'A risk register and heat map tied to your business, with a prioritised treatment roadmap that puts budget where it cuts the most risk.',
      },
      {
        id: 'compliance-readiness',
        title: 'Compliance Readiness',
        headline:
          'A clear, evidence-based read of where you stand against the standard, and exactly what it takes to get ready.',
        assess: [
          ['Control-by-control gap', 'Assessed against the target standard'],
          ['Policy, process & evidence', 'What is documented, done and provable'],
          ['Data handling & privacy', 'How personal and sensitive data is managed'],
          ['Technical & org controls', 'The safeguards the standard expects'],
          ['Path to readiness', 'Prioritised, sequenced remediation'],
        ],
        frameworks: ['ISO 27001', 'NIST CSF / 800-53', 'SOC 2', 'HIPAA', 'GDPR'],
        receive:
          'A gap report and readiness roadmap. We prepare you for audit and certification. ISO 27001 certificates are issued only by an accredited body, and HIPAA and GDPR have no certificate, so we deliver readiness, not a false badge.',
      },
      {
        id: 'configuration-review',
        title: 'Configuration Review',
        headline:
          'Checking that the systems you run are hardened the way the benchmarks say they should be.',
        assess: [
          ['Operating systems & servers', 'Windows and Linux hosts and workstations'],
          ['Databases & app servers', 'Engines, services and middleware'],
          ['Network devices', 'Firewalls, switches and routers'],
          ['Baseline hardening', 'Measured against CIS Benchmarks'],
          ['Configuration drift', 'Gaps that have crept in over time'],
        ],
        frameworks: ['CIS Benchmarks', 'Vendor hardening guides'],
        receive:
          'A per-system hardening report mapped to CIS controls, with clear, specific remediation steps and a prioritised fix list.',
      },
      {
        id: 'cloud-security-review',
        title: 'Cloud Security Review',
        headline:
          'Reviewing how your cloud is built and configured, from identity and data to network and logging.',
        assess: [
          ['Identity & access', 'IAM, roles and least privilege'],
          ['Storage & data', 'Encryption and public-exposure checks'],
          ['Network & segmentation', 'Security groups, boundaries and exposure'],
          ['Logging & monitoring', 'Audit trails, guardrails and alerting'],
          ['Posture vs benchmarks', 'CIS Foundations and Well-Architected'],
        ],
        frameworks: ['CIS AWS / Azure / GCP', 'AWS Well-Architected', 'CSA CCM'],
        receive:
          'A cloud posture report per account or subscription, with prioritised misconfiguration fixes and guardrails to stop them recurring.',
      },
      {
        id: 'security-control-validation',
        title: 'Security Control Validation',
        headline:
          'Proving your security tools actually detect and block real attacks, not just that they are installed.',
        assess: [
          ['Endpoint protection', 'EDR, antivirus and host controls'],
          ['Email & web filtering', 'Phishing, payload and content controls'],
          ['Network controls', 'WAF, IPS and perimeter defences'],
          ['SIEM detection', 'Alerting and detection coverage'],
          ['Tested with ATT&CK', 'Real adversary techniques, safely run'],
        ],
        frameworks: ['MITRE ATT&CK', 'NIST SP 800-53A'],
        receive:
          'A control-effectiveness matrix showing which techniques were detected, blocked or missed, with specific tuning recommendations to close the gaps.',
      },
      {
        id: 'soc-maturity-assessment',
        title: 'SOC Maturity Assessment',
        headline:
          'A structured read of how capable your security operations really are, and where to invest to level up.',
        assess: [
          ['People, process, technology', 'The three pillars of the SOC'],
          ['Detection & response', 'Triage, escalation and incident handling'],
          ['Use-case coverage', 'What you can actually detect today'],
          ['Threat intel & hunting', 'Proactive capability and inputs'],
          ['Scored on SOC-CMM', 'An objective maturity baseline'],
        ],
        frameworks: ['SOC-CMM', 'MITRE ATT&CK'],
        receive:
          'A maturity scorecard across every SOC domain, with a prioritised, realistic improvement roadmap to raise capability where it counts.',
      },
    ],
  },

  team: {
    heading: 'The people who do the work',
    intro:
      'Every engagement is led hands-on by senior, certified offensive-security talent. It is never handed to juniors behind a scanner.',
    lead: {
      initials: 'US',
      name: 'Umar Siddiqui',
      title: 'Senior Cybersecurity Consultant',
      role: 'Security Practice Lead',
      bio: 'Umar has spent more than seven years breaking into and hardening critical systems for banking, fintech, aviation, insurance and government clients. He stays on each engagement from first scope to the final retest, and has scoped over 100 RFPs across penetration testing and compliance.',
    },
    stats: [
      { value: '100+', label: 'Engagements delivered' },
      { value: '7+', label: 'Years in offensive security' },
    ],
    hallOfFame: {
      title: 'Hall of Fame recognition',
      names: ['BMW', 'Dell', 'Huawei'],
      note: 'For responsible disclosure of vulnerabilities in their products, alongside bug-bounty findings reported to organisations around the world.',
    },
    certificationsTitle: 'Certifications held',
    certifications: [
      ['OSCP', 'OffSec', 'Hands-on exploitation and manual penetration testing'],
      ['OSCP+', 'OffSec', 'Advanced, continuing offensive-security credential'],
      ['CISM', 'ISACA', 'Information security management and governance'],
      ['CRTP', 'Altered Security', 'Active Directory attack and red teaming'],
      ['eCTHP', 'INE Security', 'Threat hunting and proactive detection'],
      ['eWPT', 'INE Security', 'Web application penetration testing'],
      ['CEH Practical', 'EC-Council', 'Practical ethical hacking and assessment'],
    ],
  },

  work: {
    heading: 'Past security projects',
    intro:
      'Client names stay confidential. The scope and the numbers below come from hands-on delivery for regulated clients.',
    research: [
      {
        label: 'Vulnerability research',
        title: 'Critical SQL injection in HiveCFM',
        body: 'Our practice lead found a critical SQL-injection vulnerability in HiveCFM through original research and disclosed it responsibly.',
        resultLabel: 'Assigned CVE ID',
        result: 'CVE-2025-71028',
      },
      {
        label: 'Responsible disclosure',
        title: 'DNS access-control flaw at Exoscale',
        body: "A user of this European cloud provider could create a DNS record on a domain they did not own. The flaw was reported to the provider's security team.",
        resultLabel: 'What Exoscale said',
        quote:
          "You found a nice vulnerability with the DNS tool — you were able to create a record on a domain you don't own, when you should not have been able to.",
      },
    ],
    projects: [
      {
        title: 'Penetration testing',
        body: 'Manual, evidence-led tests of web, API, mobile and network targets, plus red-team-style assessment.',
        results: [
          ['40+', 'tests led'],
          ['120+', 'critical and high findings'],
        ],
      },
      {
        title: 'Security baselines and hardening',
        body: 'Minimum baseline security standards (MBSS) written from scratch using CIS, STIG and vendor guidance, including for a military client.',
        results: [
          ['100+', 'baselines built'],
          ['70+', 'technologies hardened and reviewed'],
        ],
      },
      {
        title: 'Regulatory gap and risk assessments',
        body: 'Reviews against SAMA CSF, NIST RMF and the Saudi NCA controls: ECC, TCC, OSMACC, CCC and DCC.',
        results: [
          ['5+', 'SAMA / NCA gap assessments'],
          ['15+', 'assets risk-assessed'],
        ],
      },
      {
        title: 'Cloud security reviews',
        body: 'Posture reviews of environments hosted in Saudi cloud regions.',
        platforms: ['Huawei Cloud', 'GCP', 'OCI'],
        platformsLabel: 'platforms reviewed',
      },
    ],
    ctaText: 'Need something similar assessed?',
  },

  reviews: {
    heading: 'What security leaders say',
    intro:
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
          'He can tackle any cybersecurity problem with ease — especially vulnerability and penetration testing. We worked together on several projects, and his expertise helped our company immensely. His work ethic and communication stand out, and he adapts easily to any business dynamic. I recommend him without hesitation.',
        role: 'Chief Information Security Officer',
        org: 'A bank',
      },
      {
        quote:
          "A dedicated cybersecurity expert with strong technical skills. His ability to find and address risks and vulnerabilities is a key contribution to raising any organisation's security posture. A great team player and a true professional.",
        role: 'GRC Manager',
        org: 'A large insurance company',
      },
      {
        quote:
          'It was a real pleasure to work with Umar. His leadership and organisational skills were invaluable to the company. The work at a large fintech is most challenging, and he thrived.',
        role: 'Manager, Cyber Security',
        org: 'One of the largest services companies',
      },
    ],
  },

  process: {
    heading: 'How an engagement runs',
    steps: [
      {
        title: 'Scope & authorise',
        body: 'We agree targets, rules of engagement, access and emergency contacts. Nothing is tested without signed authorisation.',
      },
      {
        title: 'Recon & assessment',
        body: 'We map the attack surface and architecture, and gather the evidence each control and system needs.',
      },
      {
        title: 'Testing & analysis',
        body: 'Controlled testing with safeguards that protect availability. Every finding is validated and false positives are removed.',
      },
      {
        title: 'Reporting',
        body: 'You get one report that is clear enough for the board and specific enough for the engineers.',
      },
      {
        title: 'Revalidation',
        body: 'Once you have applied the fixes we retest, confirm each issue is closed, and give you an audit-ready sign-off.',
      },
    ],
    reportTitle: 'What is in the report',
    report: [
      ['Executive summary', 'Your security posture and key risks in plain business language'],
      ['Risk-rated findings', 'Severity, CVSS 3.1 score, likelihood and business impact for each issue'],
      ['Proof & evidence', 'A reproducible proof of concept, so nothing is taken on trust'],
      ['Prioritised remediation', 'Specific fixes with suggested owners and sequencing'],
      ['Standards mapping', 'Findings mapped to the framework your auditors and regulators recognise'],
    ],
    remoteTitle: 'Working across borders',
    remote:
      'We deliver remotely to clients in many countries and time zones, and handle the authorisation and data-handling paperwork each jurisdiction expects.',
  },

  contact: {
    titleLine1: 'Let us test it before',
    titleLine2: 'someone else does.',
    description:
      'Tell us what you are building or running, and we will scope the right engagement: a focused penetration test, a compliance readiness review, or a full security baseline. A short call is all it takes to start.',
    imageSrc: cybersecurityCtaImg,
    imageAlt: 'Active perimeter security testing radar',
    channels: [
      {
        label: 'Email',
        value: 'info@markcoders.com',
        href: 'mailto:info@markcoders.com?subject=Cybersecurity%20enquiry',
      },
      {
        label: 'WhatsApp',
        value: '+92 334 3276102',
        href: 'https://wa.me/923343276102',
        external: true,
      },
      {
        label: 'Phone',
        value: '+92 334 1218085',
        href: 'tel:+923341218085',
      },
    ],
  },
};
