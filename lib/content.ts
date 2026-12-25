import type { LucideIcon } from 'lucide-react'
import { BrainCircuit, ClipboardCheck, Crosshair, FileCode2, GraduationCap, ShieldCheck, Swords, UserCog } from 'lucide-react'

export const site = {
  name: 'Threatory Technologies',
  legalName: 'Threatory Technologies Private Limited',
  short: 'Threatory',
  email: 'engagements@threatory.io',
  // Google Apps Script web app that receives the contact form. See apps-script/README.md.
  formEndpoint: 'https://script.google.com/macros/s/AKfycbwD6sgbaL4CvA1o4uVQwzJiDTbclZTA9CB80mgv_nhCuQOvlcBH6ziERioJohLDTYHz/exec',
  phone: { display: '+91 80742 69101', href: 'tel:+918074269101' },
  cin: 'U62090TS2026PTC216373',
  office: 'Hyderabad, Telangana, India',
  tagline: 'Security products and offensive security services.',
  description:
    'Threatory Technologies builds security products, including CQSafe, which protects cryptography against quantum and AI-driven attacks, and delivers penetration testing, red teaming, AI security, code review, compliance and security training.',
}

export const nav = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Research', href: '/research/' },
  { label: 'Contact', href: '#contact' },
]

// Section links are bare hashes on the home page; on other pages they point back to it.
export function sectionHref(href: string, onHome: boolean) {
  return !onHome && href.startsWith('#') ? `/${href}` : href
}

export const highlights = [
  {
    title: 'Future-proof cryptography',
    body: 'CQSafe finds the cryptography you run and gets it ready for quantum computers and AI-driven attacks.',
    href: '#products',
  },
  {
    title: 'Offensive security',
    body: 'Penetration testing, red teaming, AI security and code review that show what an attacker could reach.',
    href: '#services',
  },
  {
    title: 'Compliance and training',
    body: 'SOC 2 and ISO 27001 readiness, and security awareness training for your people.',
    href: '#services',
  },
]

export type Verdict = 'approved' | 'deprecated' | 'vulnerable'

export type Tone = 'signal' | 'alert' | 'mist'

export type CqsafeRow = {
  asset: string
  detail: string
  verdict?: Verdict
  target?: string
  tag?: { label: string; tone: Tone }
  progress?: number
}

export type CqsafeStep = {
  title: string
  lead: string
  body: string
  rows: CqsafeRow[]
  code?: { file: string; removed: string[]; added: string[] }
  footer?: string
}

export const cqsafeSteps: CqsafeStep[] = [
  {
    title: 'Discover',
    lead: 'Find every place your organisation uses cryptography: in code, on the network and on servers.',
    body: 'CQSafe scans your repositories, your public and internal endpoints, and your hosts through a lightweight agent. You get one inventory of every algorithm, key, certificate and crypto library, and you can export it as a standard CycloneDX cryptographic bill of materials (CBOM).',
    rows: [
      { asset: 'payments-api', detail: 'RSA-2048 key exchange in checkout/tls.go:88', tag: { label: 'Code', tone: 'mist' } },
      { asset: 'db-prod-03', detail: 'OpenSSL 1.1.1', tag: { label: 'Host', tone: 'mist' } },
      { asset: 'vpn.example.com', detail: 'Offers no post-quantum key exchange', tag: { label: 'Endpoint', tone: 'mist' } },
      { asset: 'infra/legacy', detail: 'Private key committed to the repository. Flagged, never stored.', tag: { label: 'Secret', tone: 'alert' } },
    ],
    footer: 'Export as CycloneDX CBOM',
  },
  {
    title: 'Assess',
    lead: 'See which findings matter, judged against the standards you have to meet.',
    body: 'Each finding is checked against NIST, CNSA 2.0 and BSI guidance, with the source cited. Your own policies run as code, and risk is weighted by how exposed a system is and how long its data must stay secret.',
    rows: [
      { asset: 'customer-portal', detail: 'ECDH P-256 key exchange', verdict: 'vulnerable' },
      { asset: 'NIST IR 8547', detail: 'Disallowed after 2035', tag: { label: 'Standard', tone: 'mist' } },
      { asset: 'Exposure', detail: 'Public-facing, holds 10-year records', tag: { label: 'High priority', tone: 'alert' } },
      { asset: 'Policy: PQ by 2030', detail: 'This finding breaks your policy', tag: { label: 'Violation', tone: 'alert' } },
    ],
  },
  {
    title: 'Migrate',
    lead: 'Get the fix, not just the finding.',
    body: 'For each weak algorithm, CQSafe gives a tested replacement recipe for your language and library, with code before and after. Your teams make every change themselves, and your AI coding assistant can pull the same guidance straight into the editor.',
    rows: [
      { asset: 'Finding #412', detail: 'RSA key exchange in Go crypto/tls', target: 'X25519 + ML-KEM-768' },
      { asset: 'Recipe', detail: 'A 3-line config change', tag: { label: 'Tested on Go 1.24+', tone: 'signal' } },
      { asset: 'In the editor', detail: '\u201cHow do I fix finding #412?\u201d', tag: { label: 'Recipe in place', tone: 'signal' } },
    ],
    code: {
      file: 'checkout/tls.go',
      removed: ['CipherSuites: []uint16{tls.TLS_RSA_WITH_AES_128_GCM_SHA256},'],
      added: ['MinVersion: tls.VersionTLS13,', 'CurvePreferences: []tls.CurveID{tls.X25519MLKEM768},'],
    },
  },
  {
    title: 'Track',
    lead: 'Prove progress to your board and your auditors, on schedule.',
    body: 'Set milestones against regulatory deadlines and follow a readiness score as it changes. CQSafe forecasts whether you\u2019ll finish in time, keeps a risk register, and alerts you when something slips. Monthly reports and audit logs show the work was done.',
    rows: [
      { asset: 'External TLS hybrid by June 2027', detail: 'Forecast to finish in May (80% confidence)', progress: 64 },
      { asset: 'Risk register', detail: '3 new risks this week', tag: { label: '+3', tone: 'alert' } },
      { asset: 'api-gw', detail: 'A certificate expires in 21 days', tag: { label: 'Alert', tone: 'alert' } },
      { asset: 'December report', detail: 'Audit log attached', tag: { label: 'Ready', tone: 'signal' } },
    ],
  },
]

export type Service = {
  id: string
  title: string
  summary: string
  points: string[]
  icon: LucideIcon
}

// Add a service by adding an entry here; the Services section renders one panel per entry.
export const services: Service[] = [
  {
    id: 'penetration-testing',
    title: 'Penetration testing',
    summary:
      'We attack your systems the way a real adversary would, with your permission, then show you exactly what we got into and how to close it.',
    points: ['Web applications and APIs', 'Mobile apps', 'Internal and external networks', 'Cloud configuration', 'Retesting once you have fixed'],
    icon: Crosshair,
  },
  {
    id: 'red-teaming',
    title: 'Red teaming',
    summary:
      'A goal-based campaign against your whole organisation that tests whether your team can detect and stop a determined attacker.',
    points: ['Objective-based attack scenarios', 'Phishing and social engineering', 'Detection and response assessment', 'Debrief with your defenders'],
    icon: Swords,
  },
  {
    id: 'ai-security',
    title: 'AI security',
    summary:
      'We test the AI and LLM features you build and use for prompt injection, data leakage and unsafe actions, and help you put guardrails in place.',
    points: ['LLM application and agent testing', 'Prompt injection and jailbreak testing', 'Data leakage and access control checks', 'Threat modelling for AI features'],
    icon: BrainCircuit,
  },
  {
    id: 'source-code-review',
    title: 'Source code review',
    summary:
      'Security engineers read your code alongside automated analysis to find the flaws scanners miss, and show your developers how to fix them.',
    points: ['Manual review of high-risk code paths', 'Authentication, authorisation and crypto checks', 'Dependency and secrets review', 'Fix guidance for your developers'],
    icon: FileCode2,
  },
  {
    id: 'soc-2',
    title: 'SOC 2 compliance',
    summary:
      'We get you ready for your SOC 2 audit: find the gaps, put the right controls and evidence in place, and support you through the audit.',
    points: ['Readiness and gap assessment', 'Policies and control design', 'Evidence collection', 'Type I and Type II audit support'],
    icon: ClipboardCheck,
  },
  {
    id: 'iso-27001',
    title: 'ISO 27001',
    summary:
      'We help you build an information security management system that meets ISO/IEC 27001 and prepare you for certification.',
    points: ['Gap assessment against ISO 27001:2022', 'Risk assessment and Statement of Applicability', 'Policies and ISMS documentation', 'Internal audit and certification support'],
    icon: ShieldCheck,
  },
  {
    id: 'virtual-ciso',
    title: 'Virtual CISO',
    summary:
      'An experienced security leader on your team part-time, who sets your security strategy, manages risk and answers to your board and customers.',
    points: ['Security strategy and roadmap', 'Risk management and reporting', 'Policy and compliance oversight', 'Customer security questionnaires', 'Incident response planning'],
    icon: UserCog,
  },
  {
    id: 'security-awareness-training',
    title: 'Security awareness training',
    summary:
      'Practical sessions that teach everyone in your organisation to spot phishing, handle data safely and report problems early.',
    points: ['Live and online sessions', 'Phishing simulations', 'Content tailored to each role', 'Progress reporting for your team'],
    icon: GraduationCap,
  },
]

export const approachSteps = [
  { title: 'Scope', body: 'We agree what is in scope, the rules of engagement, and what a good outcome looks like for you.' },
  { title: 'Test', body: 'We test by hand and with tooling, and flag anything critical as soon as we find it.' },
  { title: 'Report', body: 'You get findings ranked by real-world risk, each with evidence and clear steps to fix it.' },
  { title: 'Retest', body: 'Once you have made fixes, we test again and confirm the gaps are closed.' },
]

export const principles = [
  {
    title: 'We think like attackers',
    body: 'Our products and services come from the same offensive work, so what we build reflects how systems actually get broken into.',
  },
  {
    title: 'Findings you can act on',
    body: 'Every report says what is wrong, why it matters and what to do next, in plain language.',
  },
  {
    title: 'Ready for what comes next',
    body: 'We are building for the quantum transition now, so your encryption does not become the weak point later.',
  },
]

export type Source = { title: string; publisher: string; year: string; note: string; url: string }

export type Threat = { title: string; summary: string; facts: { text: string; url: string }[] }

export const threats: Threat[] = [
  {
    title: 'The quantum threat',
    summary:
      'A large enough quantum computer running Shor\u2019s algorithm would break RSA and elliptic-curve cryptography, the public-key encryption behind TLS, VPNs, code signing and most digital identity.',
    facts: [
      {
        text: 'Attackers can record encrypted traffic today and decrypt it once a capable quantum computer exists. Anything that must stay secret for years is already at risk.',
        url: 'https://www.cisa.gov/resources-tools/resources/quantum-readiness-migration-post-quantum-cryptography',
      },
      {
        text: 'In 2025 Google estimated that RSA-2048 could be broken with fewer than a million noisy qubits, twenty times fewer than its 2019 estimate.',
        url: 'https://security.googleblog.com/2025/05/tracking-cost-of-quantum-factori.html',
      },
      {
        text: 'NIST published its first post-quantum standards in 2024 and proposes deprecating RSA and elliptic-curve algorithms after 2030 and disallowing them after 2035.',
        url: 'https://csrc.nist.gov/pubs/ir/8547/ipd',
      },
    ],
  },
  {
    title: 'The AI threat',
    summary:
      'AI does not need a quantum computer. It is already making attacks on cryptography, and on the code that implements it, faster, cheaper and available to far more attackers.',
    facts: [
      {
        text: 'Deep-learning side-channel attacks have recovered secrets from a protected, fifth-order masked implementation of Kyber, the scheme standardised as ML-KEM.',
        url: 'https://eprint.iacr.org/2022/1713',
      },
      {
        text: 'Machine-learning models have recovered secrets from Learning With Errors, the problem behind lattice cryptography, in reduced research settings.',
        url: 'https://arxiv.org/abs/2207.04785',
      },
      {
        text: 'AI tools are finding real vulnerabilities in widely used code, including OpenSSL and the Linux kernel, the same code that carries your cryptography.',
        url: 'https://security.googleblog.com/2024/11/leveling-up-fuzzing-finding-more.html',
      },
    ],
  },
]

export const reading: { title: string; intro: string; sources: Source[] }[] = [
  {
    title: 'Post-quantum standards and deadlines',
    intro: 'What governments and standards bodies require, and by when.',
    sources: [
      {
        title: 'NIST releases first 3 finalized post-quantum encryption standards',
        publisher: 'NIST',
        year: '2024',
        note: 'ML-KEM, ML-DSA and SLH-DSA become the first approved replacements for RSA and elliptic-curve cryptography.',
        url: 'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards',
      },
      {
        title: 'IR 8547: Transition to post-quantum cryptography standards',
        publisher: 'NIST',
        year: '2024',
        note: 'The proposed timeline to deprecate quantum-vulnerable algorithms after 2030 and disallow them after 2035.',
        url: 'https://csrc.nist.gov/pubs/ir/8547/ipd',
      },
      {
        title: 'NIST selects HQC as fifth algorithm for post-quantum encryption',
        publisher: 'NIST',
        year: '2025',
        note: 'A backup to ML-KEM built on different mathematics, in case lattice schemes are weakened.',
        url: 'https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption',
      },
      {
        title: 'Quantum-readiness: migration to post-quantum cryptography',
        publisher: 'CISA, NSA and NIST',
        year: '2023',
        note: 'Joint guidance on building a cryptographic inventory and planning the migration now.',
        url: 'https://www.cisa.gov/resources-tools/resources/quantum-readiness-migration-post-quantum-cryptography',
      },
      {
        title: 'Timelines for migration to post-quantum cryptography',
        publisher: 'UK NCSC',
        year: '2025',
        note: 'Milestones for 2028, 2031 and 2035, with the inventory work starting first.',
        url: 'https://www.ncsc.gov.uk/guidance/pqc-migration-timelines',
      },
      {
        title: 'A coordinated implementation roadmap for the transition to post-quantum cryptography',
        publisher: 'European Commission',
        year: '2025',
        note: 'The EU plan for member states to begin the transition by 2026 and protect critical infrastructure by 2030.',
        url: 'https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography',
      },
    ],
  },
  {
    title: 'Quantum computing research',
    intro: 'The science behind the threat and how quickly it is moving.',
    sources: [
      {
        title: 'Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer',
        publisher: 'Peter Shor',
        year: '1994',
        note: 'The algorithm that shows a quantum computer can break RSA and elliptic-curve cryptography.',
        url: 'https://arxiv.org/abs/quant-ph/9508027',
      },
      {
        title: 'How to factor 2048 bit RSA integers with less than a million noisy qubits',
        publisher: 'Craig Gidney, Google Quantum AI',
        year: '2025',
        note: 'The research behind the latest, much lower estimate of what it takes to break RSA-2048.',
        url: 'https://arxiv.org/abs/2505.15917',
      },
      {
        title: 'Tracking the cost of quantum factoring',
        publisher: 'Google Security Blog',
        year: '2025',
        note: 'A plain-language summary of how the estimated cost of breaking RSA keeps falling.',
        url: 'https://security.googleblog.com/2025/05/tracking-cost-of-quantum-factori.html',
      },
      {
        title: 'Quantum threat timeline report 2024',
        publisher: 'Global Risk Institute',
        year: '2024',
        note: 'Leading quantum experts on how likely a cryptographically relevant quantum computer is within 5, 10 and 15 years.',
        url: 'https://globalriskinstitute.org/publication/2024-quantum-threat-timeline-report/',
      },
      {
        title: 'The state of the post-quantum Internet',
        publisher: 'Cloudflare',
        year: '2024',
        note: 'How much real traffic is already protected by post-quantum key agreement, and what is still left to do.',
        url: 'https://blog.cloudflare.com/pq-2024/',
      },
    ],
  },
  {
    title: 'AI attacks on cryptography',
    intro: 'Research where machine learning breaks keys, implementations and the problems cryptography relies on.',
    sources: [
      {
        title: 'Breaking a fifth-order masked implementation of CRYSTALS-Kyber by copy-paste',
        publisher: 'Dubrova, Ngo and G\u00e4rtner, IACR ePrint',
        year: '2022',
        note: 'Neural networks recover secret data from a heavily protected implementation of the post-quantum standard.',
        url: 'https://eprint.iacr.org/2022/1713',
      },
      {
        title: 'Deep learning techniques for side-channel analysis and the ASCAD database',
        publisher: 'Benadjila et al., IACR ePrint',
        year: '2018',
        note: 'The study that made deep learning a standard tool for extracting keys from power measurements.',
        url: 'https://eprint.iacr.org/2018/053',
      },
      {
        title: 'SALSA: attacking lattice cryptography with transformers',
        publisher: 'Wenger et al., Meta AI',
        year: '2022',
        note: 'A language model trained to recover secrets from Learning With Errors problems.',
        url: 'https://arxiv.org/abs/2207.04785',
      },
      {
        title: 'SALSA VERDE: a machine learning attack on Learning With Errors with sparse small secrets',
        publisher: 'Li et al., Meta AI',
        year: '2023',
        note: 'A stronger version of the attack that reaches larger parameters than the original.',
        url: 'https://arxiv.org/abs/2306.11641',
      },
    ],
  },
  {
    title: 'AI and the wider threat',
    intro: 'How AI is changing who can attack, and how fast.',
    sources: [
      {
        title: 'Leveling up fuzzing: finding more vulnerabilities with AI',
        publisher: 'Google Security Blog',
        year: '2024',
        note: 'AI-assisted fuzzing found 26 new vulnerabilities, including one in OpenSSL.',
        url: 'https://security.googleblog.com/2024/11/leveling-up-fuzzing-finding-more.html',
      },
      {
        title: 'From Naptime to Big Sleep: using large language models to catch vulnerabilities in real-world code',
        publisher: 'Google Project Zero',
        year: '2024',
        note: 'An AI agent finds an exploitable bug in SQLite before it reaches a release.',
        url: 'https://googleprojectzero.blogspot.com/2024/10/from-naptime-to-big-sleep.html',
      },
      {
        title: 'How I used o3 to find CVE-2025-37899, a remote zero-day in the Linux kernel',
        publisher: 'Sean Heelan',
        year: '2025',
        note: 'A security researcher uses an AI model to find a remotely reachable kernel vulnerability.',
        url: 'https://sean.heelan.io/2025/05/22/how-i-used-o3-to-find-cve-2025-37899-a-remote-zeroday-vulnerability-in-the-linux-kernels-smb-implementation/',
      },
      {
        title: 'Disrupting an AI-orchestrated cyber espionage campaign',
        publisher: 'Anthropic',
        year: '2025',
        note: 'A state-sponsored group used AI agents to carry out most of an intrusion campaign with little human input.',
        url: 'https://www.anthropic.com/news/disrupting-AI-espionage',
      },
      {
        title: 'Impact of AI on cyber threat from now to 2027',
        publisher: 'UK NCSC',
        year: '2025',
        note: 'The UK assessment that AI will make intrusions more effective and widen the gap between prepared and unprepared organisations.',
        url: 'https://www.ncsc.gov.uk/report/impact-ai-cyber-threat-now-2027',
      },
      {
        title: 'The near-term impact of AI on the cyber threat',
        publisher: 'UK NCSC',
        year: '2024',
        note: 'Why AI will increase the volume and impact of cyber attacks over the next two years.',
        url: 'https://www.ncsc.gov.uk/report/impact-of-ai-on-cyber-threat',
      },
    ],
  },
]

export type Client = { name: string; logo: string; width: number; height: number; displayHeight: number }

// Logos are white marks on transparency (see public/clients). displayHeight evens out the optical size.
export const clients: Client[] = [
  { name: 'Condition Zebra', logo: '/clients/condition-zebra.png', width: 335, height: 90, displayHeight: 34 },
  { name: 'Bharatiya Vidya Bhavan', logo: '/clients/bharatiya-vidya-bhavan.png', width: 161, height: 160, displayHeight: 56 },
  { name: 'IIT Jammu', logo: '/clients/iit-jammu.png', width: 70, height: 82, displayHeight: 56 },
  { name: 'WE HUB', logo: '/clients/we-hub.png', width: 238, height: 160, displayHeight: 46 },
]
