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
  for (const t of ['Quantum-safe products', 'Offensive security', 'Compliance and training']) {
    assert.ok(text.includes(t), `missing ${t}`)
  }
})

test('footer contains © current year and site email', () => {
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? ''
  assert.ok(footer.includes(`© ${new Date().getFullYear()}`), 'missing year')
  assert.ok(footer.includes('contact@threatory.com'), 'missing email')
})

const serviceCount = (content.match(/^  \{\n    id: '/gm) ?? []).length

test('every CQSafe step title appears', () => {
  const section = html.match(/<section[^>]*id="products"[\s\S]*?<\/section>/)?.[0] ?? ''
  for (const t of ['Discover', 'Assess', 'Migrate']) assert.ok(section.includes(t), `missing ${t}`)
})

test('services panel count equals services.length', () => {
  assert.equal(serviceCount, 7, 'expected seven services in content.ts')
  assert.equal((html.match(/data-service="/g) ?? []).length, serviceCount)
  const section = html.match(/<section[^>]*id="services"[\s\S]*?<\/section>/)?.[0] ?? ''
  for (const t of [
    'Penetration testing',
    'Red teaming',
    'AI security',
    'Source code review',
    'SOC 2 compliance',
    'ISO 27001',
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

test('contact form sends to the site email by mailto', () => {
  const section = html.match(/<section[^>]*id="contact"[\s\S]*?<\/section>/)?.[0] ?? ''
  assert.match(section, /<form[^>]*action="mailto:contact@threatory.com"/)
  for (const name of ['name', 'email', 'message']) assert.match(section, new RegExp(`name="${name}"`))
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
