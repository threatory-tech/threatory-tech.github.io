import type { LucideIcon } from 'lucide-react'
import { BrainCircuit, ClipboardCheck, Crosshair, FileCode2, GraduationCap, ShieldCheck, Swords } from 'lucide-react'

export const site = {
  name: 'Threatory Technologies',
  short: 'Threatory',
  // Placeholder until the real address is confirmed.
  email: 'contact@threatory.com',
  tagline: 'Security products and offensive security services.',
  description:
    'Threatory Technologies builds security products, including CQSafe for post-quantum readiness, and delivers penetration testing, red teaming, AI security, code review, compliance and security training.',
}

export const nav = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
]

export const highlights = [
  {
    title: 'Quantum-safe products',
    body: 'CQSafe finds the cryptography you run and gets it ready for quantum computers.',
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

export type CqsafeStep = {
  title: string
  body: string
  rows: { asset: string; detail: string; verdict?: Verdict; target?: string }[]
}

export const cqsafeSteps: CqsafeStep[] = [
  {
    title: 'Discover',
    body: 'Find the cryptography you run across source code, network services and hosts: algorithms, key sizes, certificates and protocols.',
    rows: [
      { asset: 'payments-api:443', detail: 'TLS 1.2, RSA-2048 certificate' },
      { asset: 'auth-service repo', detail: 'SHA-1 used in token signing' },
      { asset: 'db-host-03', detail: 'SSH host key ECDSA P-256' },
      { asset: 'legacy-vpn', detail: '3DES cipher suite enabled' },
    ],
  },
  {
    title: 'Assess',
    body: 'Score every finding against published standards. See what NIST approves, what it has deprecated, and what a quantum computer would break.',
    rows: [
      { asset: 'legacy-vpn', detail: '3DES', verdict: 'deprecated' },
      { asset: 'auth-service repo', detail: 'SHA-1', verdict: 'deprecated' },
      { asset: 'payments-api:443', detail: 'RSA-2048', verdict: 'vulnerable' },
      { asset: 'db-host-03', detail: 'AES-256-GCM', verdict: 'approved' },
    ],
  },
  {
    title: 'Migrate',
    body: 'Plan the move to post-quantum algorithms such as ML-KEM and ML-DSA, starting with the systems that matter most, and build in crypto-agility so the next change is easier.',
    rows: [
      { asset: 'payments-api:443', detail: 'RSA-2048', target: 'ML-KEM-768 hybrid' },
      { asset: 'auth-service repo', detail: 'SHA-1', target: 'SHA-384' },
      { asset: 'code signing', detail: 'ECDSA P-256', target: 'ML-DSA-65' },
      { asset: 'legacy-vpn', detail: '3DES', target: 'AES-256-GCM' },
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
