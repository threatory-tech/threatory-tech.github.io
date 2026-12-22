import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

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
  for (const t of ['Quantum-safe products', 'Offensive security', 'Security training']) {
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
  assert.ok(serviceCount >= 2, 'expected at least two services in content.ts')
  assert.equal((html.match(/data-service="/g) ?? []).length, serviceCount)
  for (const t of ['Penetration testing', 'Security training']) assert.ok(text.includes(t))
})

test('every approach step title appears', () => {
  const section = html.match(/<section[^>]*id="approach"[\s\S]*?<\/section>/)?.[0] ?? ''
  for (const t of ['Scope', 'Test', 'Report', 'Retest']) assert.ok(section.includes(t), `missing ${t}`)
})

test('early access CTA links to #contact', () => {
  assert.match(html, /<a[^>]*href="#contact"[^>]*>[^<]*(R|r)equest early access/)
})
