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
