import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8')
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ')

test('exports index.html with title containing "Threatory"', () => {
  assert.match(html, /<title>[^<]*Threatory[^<]*<\/title>/)
})

const content = readFileSync(new URL('../lib/content.ts', import.meta.url), 'utf8')
const navHrefs = [...content.matchAll(/href: '(#[a-z-]+)'/g)].map((m) => m[1])

test('header has nav links for each nav item', () => {
  const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? ''
  for (const href of ['#products', '#services', '#approach', '#contact']) {
    assert.ok(header.includes(`href="${href}"`), `header missing ${href}`)
  }
})

test('hero contains the three highlight tile titles', () => {
  for (const t of ['Future-proof cryptography', 'Offensive security', 'Compliance and training']) {
    assert.ok(text.includes(t), `missing ${t}`)
  }
})

test('footer contains © current year and site email', () => {
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? ''
  assert.ok(footer.includes(`© ${new Date().getFullYear()}`), 'missing year')
  assert.ok(footer.includes('engagements@threatory.io'), 'missing email')
})

const serviceCount = (content.match(/^  \{\n    id: '/gm) ?? []).length

test('every CQSafe step title appears', () => {
  const section = html.match(/<section[^>]*id="products"[\s\S]*?<\/section>/)?.[0] ?? ''
  for (const t of ['Discover', 'Assess', 'Migrate', 'Track']) assert.ok(section.includes(t), `missing ${t}`)
})

test('CQSafe steps carry their lead lines and examples', () => {
  const section = html.match(/<section[^>]*id="products"[\s\S]*?<\/section>/)?.[0] ?? ''
  const t = section.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ')
  for (const s of [
    'Find every place your organisation uses cryptography',
    'CycloneDX cryptographic bill of materials',
    'See which findings matter, judged against the standards you have to meet.',
    'Get the fix, not just the finding.',
    'Prove progress to your board and your auditors, on schedule.',
    'checkout/tls.go:88',
    'X25519 + ML-KEM-768',
    'certificate expires in 21 days',
  ])
    assert.ok(t.includes(s), `missing ${s}`)
})

test('services panel count equals services.length', () => {
  assert.equal(serviceCount, 8, 'expected eight services in content.ts')
  assert.equal((html.match(/data-service="/g) ?? []).length, serviceCount)
  const section = html.match(/<section[^>]*id="services"[\s\S]*?<\/section>/)?.[0] ?? ''
  for (const t of [
    'Penetration testing',
    'Red teaming',
    'AI security',
    'Source code review',
    'SOC 2 compliance',
    'ISO 27001',
    'Virtual CISO',
    'Security awareness training',
  ])
    assert.ok(section.includes(t), `missing service ${t}`)
})

test('every approach step title appears', () => {
  const section = html.match(/<section[^>]*id="approach"[\s\S]*?<\/section>/)?.[0] ?? ''
  for (const t of ['Scope', 'Test', 'Report', 'Retest']) assert.ok(section.includes(t), `missing ${t}`)
})

test('early access CTA links to #contact', () => {
  assert.match(html, /<a[^>]*href="#contact"[^>]*>[^<]*(R|r)equest early access/)
})

test('every in-page href target exists', () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
  const targets = [...html.matchAll(/href="#([^"]*)"/g)].map((m) => m[1])
  assert.ok(targets.length > 5)
  for (const t of targets) assert.ok(ids.has(t), `href="#${t}" has no matching id`)
})

test('no demo placeholders or alert() in output', () => {
  assert.ok(!/\(Demo\)/i.test(html))
  const js = readdirSync(new URL('../out/_next/static/chunks/', import.meta.url), { recursive: true })
    .filter((f) => String(f).endsWith('.js'))
    .map((f) => readFileSync(new URL(`../out/_next/static/chunks/${f}`, import.meta.url), 'utf8'))
    .join('\n')
  assert.ok(!/\(Demo\)/.test(js))
})

test('contact form posts to the Apps Script web app, not the mail app', () => {
  const section = html.match(/<section[^>]*id="contact"[\s\S]*?<\/section>/)?.[0] ?? ''
  const form = section.match(/<form[^>]*>/)?.[0] ?? ''
  assert.match(form, /action="https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec"/)
  assert.match(form, /method="post"/)
  assert.ok(!/action="mailto:/.test(section), 'form must not use a mailto: action')
  assert.ok(!/text\/plain/.test(form), 'form must not use text/plain encoding')
  for (const name of ['name', 'email', 'company', 'message', 'website']) assert.match(section, new RegExp(`name="${name}"`))
  assert.match(section, />Send message</)
  assert.ok(section.includes('href="mailto:engagements@threatory.io"'), 'direct email link stays as a fallback')
})

test('contact form endpoint is the real deployment, not the placeholder', () => {
  assert.ok(!html.includes('PENDING_DEPLOYMENT_ID'), 'put the Apps Script web app URL in site.formEndpoint')
})

test('contact form script handles success and failure', () => {
  const js = readdirSync(new URL('../out/_next/static/chunks/', import.meta.url), { recursive: true })
    .filter((f) => String(f).endsWith('.js'))
    .map((f) => readFileSync(new URL(`../out/_next/static/chunks/${f}`, import.meta.url), 'utf8'))
    .join('\n')
  for (const s of ['_via', 'We have your message.', 'Your message was not sent.', 'Send another message'])
    assert.ok(js.includes(s), `missing ${s}`)
  assert.ok(!/location\.href\s*=\s*`mailto:/.test(js), 'must not open the mail app')
})

test('headings are not hidden by inline opacity:0', () => {
  for (const m of html.matchAll(/<h[12][^>]*style="([^"]*)"/g)) assert.ok(!/opacity:\s*0(?![.\d])/.test(m[1]), m[0])
})

test('CTA band invites people to get in touch', () => {
  assert.ok(text.includes('Find your weaknesses before attackers do'))
})

test('no content is hidden by inline opacity in the static HTML', () => {
  const hidden = [...html.matchAll(/<(\w+)[^>]*style="[^"]*opacity:\s*0(\.0+\d*)?(?![.\d1-9])[^"]*"/g)].map((m) => m[0].slice(0, 120))
  assert.deepEqual(hidden, [])
})

test('the js class is added after hydration, not by an inline script', () => {
  assert.ok(!html.includes("classList.add('js')"), 'inline script hides reveal content before the bundle runs')
  const src = readFileSync(new URL('../components/smooth-scroll.tsx', import.meta.url), 'utf8')
  assert.match(src, /classList\.add\('js'\)/)
})

test('motion animations follow the reduced-motion setting', () => {
  const src = readFileSync(new URL('../components/smooth-scroll.tsx', import.meta.url), 'utf8')
  assert.match(src, /<MotionConfig reducedMotion="user">/)
})

test('publishes for the threatory.io custom domain', () => {
  assert.equal(readFileSync(new URL('../out/CNAME', import.meta.url), 'utf8').trim(), 'threatory.io')
  assert.match(html, /https:\/\/threatory\.io\//)
})

test('CQSafe covers both quantum and AI threats and links to the research page', () => {
  const section = html.match(/<section[^>]*id="products"[\s\S]*?<\/section>/)?.[0] ?? ''
  const sectionText = section.replace(/<[^>]+>/g, ' ')
  assert.match(sectionText, /quantum/i)
  assert.match(sectionText, /\bAI\b/)
  assert.match(section, /href="\/research\/"/)
})

const researchHtml = readFileSync(new URL('../out/research/index.html', import.meta.url), 'utf8')
const researchText = researchHtml.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ')

test('header links to the research page', () => {
  const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? ''
  assert.match(header, /href="\/research\/"[^>]*>Research</)
})

test('research page explains the quantum and AI threats', () => {
  assert.match(researchHtml, /<title>[^<]*Research[^<]*<\/title>/)
  for (const t of ['The quantum threat', 'The AI threat']) assert.ok(researchText.includes(t), `missing ${t}`)
})

test('research page links out to sources in a new tab', () => {
  const links = [...researchHtml.matchAll(/<a[^>]*href="(https?:[^"]+)"[^>]*>/g)]
  const external = links.filter((m) => !m[1].startsWith('https://threatory.io'))
  assert.ok(external.length >= 15, `expected at least 15 sources, found ${external.length}`)
  for (const m of external) {
    assert.match(m[0], /target="_blank"/, `${m[1]} should open in a new tab`)
    assert.match(m[0], /rel="noopener noreferrer"/, `${m[1]} needs rel=noopener`)
  }
  for (const u of ['https://csrc.nist.gov/pubs/ir/8547/ipd', 'https://eprint.iacr.org/2022/1713', 'https://arxiv.org/abs/2505.15917'])
    assert.ok(researchHtml.includes(u), `missing ${u}`)
})

test('research page nav points back to home-page sections', () => {
  const header = researchHtml.match(/<header[\s\S]*?<\/header>/)?.[0] ?? ''
  for (const h of ['/#products', '/#services', '/#contact']) assert.ok(header.includes(`href="${h}"`), `missing ${h}`)
  assert.ok(!/href="#(products|services|approach|contact)"/.test(header), 'research header must not use bare hash links')
})

test('clients section is hidden for now', () => {
  assert.ok(!html.includes('id="clients"'), 'clients section should not render')
})

test('footer shows the registered company details', () => {
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? ''
  const t = footer.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
  for (const s of [
    'Threatory Technologies Private Limited',
    'CIN: U62090TS2026PTC216373',
    'Hyderabad, Telangana, India',
    '+91 80742 69101',
  ])
    assert.ok(t.includes(s), `footer missing ${s}`)
  assert.match(footer, /href="tel:\+918074269101"/)
  const brand = footer.slice(0, footer.indexOf('Explore'))
  for (const s of ['Threatory Technologies Private Limited', 'U62090TS2026PTC216373', 'Hyderabad, Telangana, India'])
    assert.ok(brand.includes(s), `brand column missing ${s}`)
  assert.equal(footer.split('U62090TS2026PTC216373').length - 1, 1, 'CIN should appear once in the footer')
  assert.ok(!/>\s*Threatory\s*</.test(brand), 'footer brand should not repeat the short Threatory wordmark')
  assert.match(brand, /<svg[\s\S]*?<\/svg>[\s\S]*?Threatory Technologies Private Limited/, 'legal name should sit beside the mark')
  const order = ['Threatory Technologies Private Limited', 'Security products and offensive security services.', 'CIN:', 'Registered office:'].map((s) => brand.indexOf(s))
  assert.deepEqual([...order].sort((a, b) => a - b), order, `brand column order wrong: ${order}`)
  assert.ok(t.includes(`© ${new Date().getFullYear()} Threatory Technologies Private Limited`), 'copyright should use the legal name')
})
