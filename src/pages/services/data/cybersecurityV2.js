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
          ['Web Applications & APIs', 'OWASP Top 10 and ASVS, across the full request surface'],
          ['Mobile Applications', 'iOS and Android clients and the APIs behind them'],
          ['External & Internal Networks', 'Infrastructure, services and segmentation'],
          ['Auth, Access Control & Logic', 'Privilege, IDOR and business-logic abuse'],
          ['Safe, Controlled Exploitation', 'Confirming real impact without disruption'],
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
          ['Assets & Data', 'What matters, where it lives and who owns it'],
          ['Threats & Likelihood', 'Realistic threat scenarios and probability'],
          ['Business Impact', 'Rating each risk by consequence, not guesswork'],
          ['Existing Controls', 'What is mitigating risk today, and the residual'],
          ['Treatment Plan', 'Prioritised actions with owners and timelines'],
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
          ['Control-by-Control Gap', 'Assessed against the target standard'],
          ['Policy, Process & Evidence', 'What is documented, done and provable'],
          ['Data Handling & Privacy', 'How personal and sensitive data is managed'],
          ['Technical & Org Controls', 'The safeguards the standard expects'],
          ['Path to Readiness', 'Prioritised, sequenced remediation'],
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
          ['Operating Systems & Servers', 'Windows and Linux hosts and workstations'],
          ['Databases & App Servers', 'Engines, services and middleware'],
          ['Network Devices', 'Firewalls, switches and routers'],
          ['Baseline Hardening', 'Measured against CIS Benchmarks'],
          ['Configuration Drift', 'Gaps that have crept in over time'],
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
          ['Identity & Access', 'IAM, roles and least privilege'],
          ['Storage & Data', 'Encryption and public-exposure checks'],
          ['Network & Segmentation', 'Security groups, boundaries and exposure'],
          ['Logging & Monitoring', 'Audit trails, guardrails and alerting'],
          ['Posture vs Benchmarks', 'CIS Foundations and Well-Architected'],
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
          ['Endpoint Protection', 'EDR, antivirus and host controls'],
          ['Email & Web Filtering', 'Phishing, payload and content controls'],
          ['Network Controls', 'WAF, IPS and perimeter defences'],
          ['SIEM Detection', 'Alerting and detection coverage'],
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
          ['People, Process, Technology', 'The three pillars of the SOC'],
          ['Detection & Response', 'Triage, escalation and incident handling'],
          ['Use-Case Coverage', 'What you can actually detect today'],
          ['Threat Intel & Hunting', 'Proactive capability and inputs'],
          ['Scored on SOC-CMM', 'An objective maturity baseline'],
        ],
        frameworks: ['SOC-CMM', 'MITRE ATT&CK'],
        receive:
          'A maturity scorecard across every SOC domain, with a prioritised, realistic improvement roadmap to raise capability where it counts.',
      },
    ],
  },

  team: {
    heading: 'The People Who Do the Work',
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
      title: 'Hall of Fame Recognition',
      names: ['BMW', 'Dell', 'Huawei'],
      note: 'For responsible disclosure of vulnerabilities in their products, alongside bug-bounty findings reported to organisations around the world.',
    },
    certificationsTitle: 'Certifications Held',
    certificationsColumns: ['Certification', 'Focus Area', 'Issued By'],
    certifications: [
      { name: 'OSCP', issuer: 'OffSec', detail: 'Hands-on exploitation and manual penetration testing' },
      { name: 'OSCP+', issuer: 'OffSec', detail: 'Advanced, continuing offensive-security credential' },
      { name: 'CISM', issuer: 'ISACA', detail: 'Information security management and governance' },
      { name: 'CRTP', issuer: 'Altered Security', detail: 'Active Directory attack and red teaming' },
      { name: 'eCTHP', issuer: 'INE Security', detail: 'Threat hunting and proactive detection' },
      { name: 'eWPT', issuer: 'INE Security', detail: 'Web application penetration testing' },
      { name: 'CEH Practical', issuer: 'EC-Council', detail: 'Practical ethical hacking and assessment' },
    ],
  },

  work: {
    heading: 'Past Security Projects',
    intro:
      'Client names stay confidential. The scope and the numbers below come from hands-on delivery for regulated clients.',
    research: [
      {
        label: 'Vulnerability Research',
        title: 'Critical SQL Injection in HiveCFM',
        body: 'Our practice lead found a critical SQL-injection vulnerability in HiveCFM through original research and disclosed it responsibly.',
        resultLabel: 'Assigned CVE ID',
        result: 'CVE-2025-71028',
      },
      {
        label: 'Responsible Disclosure',
        title: 'DNS Access-Control Flaw at Exoscale',
        body: "A user of this European cloud provider could create a DNS record on a domain they did not own. The flaw was reported to the provider's security team.",
        resultLabel: 'What Exoscale Said',
        quote:
          "You found a nice vulnerability with the DNS tool — you were able to create a record on a domain you don't own, when you should not have been able to.",
      },
    ],
    projects: [
      {
        title: 'Penetration Testing',
        body: 'Manual, evidence-led tests of web, API, mobile and network targets, plus red-team-style assessment.',
        results: [
          ['40+', 'tests led'],
          ['120+', 'critical and high findings'],
        ],
      },
      {
        title: 'Security Baselines and Hardening',
        body: 'Minimum baseline security standards (MBSS) written from scratch using CIS, STIG and vendor guidance, including for a military client.',
        results: [
          ['100+', 'baselines built'],
          ['70+', 'technologies hardened and reviewed'],
        ],
      },
      {
        title: 'Regulatory Gap and Risk Assessments',
        body: 'Reviews against SAMA CSF, NIST RMF and the Saudi NCA controls: ECC, TCC, OSMACC, CCC and DCC.',
        results: [
          ['5+', 'SAMA / NCA gap assessments'],
          ['15+', 'assets risk-assessed'],
        ],
      },
      {
        title: 'Cloud Security Reviews',
        body: 'Posture reviews of environments hosted in Saudi cloud regions.',
        platforms: ['Huawei Cloud', 'Google Cloud', 'Oracle Cloud'],
      },
    ],
    caseStudiesTitle: 'Case Studies',
    caseStudiesIntro:
      'Selected engagements, written as the challenge, what we did, and the outcome. Client names stay confidential.',
    caseStudies: [
      {
        title: 'Application Penetration Testing for a Large Fintech',
        tags: ['Web / API / Mobile VAPT', 'OWASP', 'Manual exploitation', 'Revalidation'],
        challenge:
          'A fast-growing fintech handling sensitive customer and payment data needed hard assurance that its web and mobile applications and the APIs behind them could withstand real-world attack.',
        approach:
          'Grey-box penetration testing across the web application, mobile clients and backend APIs: authentication and session handling, authorisation and access control (IDOR and privilege escalation), injection, and business-logic abuse — mapped to the OWASP Top 10 and ASVS. Manual, exploitation-led testing rather than scanner output, with safe, controlled exploitation to prove real impact, then prioritised remediation and a revalidation of the fixes.',
        outcome:
          'Multiple high- and critical-severity vulnerabilities found and proven with reproducible proofs of concept, each tied to business impact and a specific fix. Critical findings were closed and revalidated, materially hardening the platform.',
      },
      {
        title: 'Cloud Security Configuration Review',
        tags: ['Cloud security review', 'Huawei Cloud / GCP / OCI', 'CIS Benchmarks', 'IAM'],
        challenge:
          'An organisation running production workloads in the cloud needed to know whether its environment was configured securely — identity, data exposure, network and logging — against recognised benchmarks.',
        approach:
          'A full configuration review of the cloud environment — IAM and least privilege, storage exposure and encryption, network segmentation and security groups, and logging and monitoring — benchmarked against CIS Cloud Foundations and provider hardening guidance. Delivered across Huawei Cloud, GCP and OCI environments.',
        outcome:
          'A prioritised set of misconfigurations surfaced and remediated: over-permissive access tightened, exposed resources locked down, and logging and guardrails established — moving the environment to a defensible, benchmark-aligned baseline.',
      },
      {
        title: 'Security Hardening & Baseline Programme at Scale',
        tags: ['Hardening', 'MBSS', 'CIS / STIG', '100+ technologies'],
        challenge:
          'A large, highly regulated organisation needed secure configuration baselines across a very broad technology estate — operating systems, databases and network devices — built to authoritative standards and defensible to auditors.',
        approach:
          'Built Minimum Baseline Security Standards (MBSS) from scratch for 100+ technologies, drawing on CIS Benchmarks, DISA STIGs and vendor whitepapers, then reviewed the configuration of 70+ technologies against them — turning fragmented, inconsistent configurations into a single hardened standard.',
        outcome:
          'A complete, audit-ready hardening baseline across the estate, giving the organisation a repeatable secure-configuration standard and a measurable reduction in configuration-level exposure.',
      },
      {
        title: 'Network & Infrastructure Penetration Testing',
        tags: [
          'External / internal network pentest',
          'Active Directory',
          'Lateral movement',
          'NIST SP 800-115 / PTES',
          'Revalidation',
        ],
        challenge:
          'A regional organisation in a regulated sector needed to know what an attacker could actually achieve against its network — from the outside in, and from the position of an insider or a compromised workstation — not just where unpatched systems existed.',
        approach:
          'A combined external and internal penetration test. From the perimeter: exposed services, misconfigured edge systems and known-exploitable vulnerabilities. From inside: network segmentation and lateral movement, Active Directory attack paths — privilege escalation, credential capture and reuse, Kerberos and delegation weaknesses — and misconfigurations and default credentials across hosts and devices. Testing was aligned to NIST SP 800-115 and PTES, with safe, controlled exploitation and attack paths chained end to end to show real impact.',
        outcome:
          'Realistic attack paths demonstrated from initial foothold through to privileged access, each proven with evidence and rated by business risk. Findings came with specific remediation — segmentation, hardening, privilege and credential fixes — and were revalidated after the client applied them, closing the routes an attacker would have used.',
      },
    ],
    ctaText: 'Need Something Similar Assessed?',
  },

  reviews: {
    heading: 'What Security Leaders Say',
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
    heading: 'How an Engagement Runs',
    steps: [
      {
        title: 'Scope & Authorise',
        body: 'We agree targets, rules of engagement, access and emergency contacts. Nothing is tested without signed authorisation.',
      },
      {
        title: 'Recon & Assessment',
        body: 'We map the attack surface and architecture, and gather the evidence each control and system needs.',
      },
      {
        title: 'Testing & Analysis',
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
    reportTitle: 'What Is in the Report',
    report: [
      ['Executive Summary', 'Your security posture and key risks in plain business language'],
      ['Risk-Rated Findings', 'Severity, CVSS 3.1 score, likelihood and business impact for each issue'],
      ['Proof & Evidence', 'A reproducible proof of concept, so nothing is taken on trust'],
      ['Prioritised Remediation', 'Specific fixes with suggested owners and sequencing'],
      ['Standards Mapping', 'Findings mapped to the framework your auditors and regulators recognise'],
    ],
    remoteTitle: 'Working Across Borders',
    remote:
      'We deliver remotely to clients in many countries and time zones, and handle the authorisation and data-handling paperwork each jurisdiction expects.',
  },

  contact: {
    titleLine1: 'Let Us Test It Before',
    titleLine2: 'Someone Else Does.',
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
