import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8')
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ')

test('exports index.html with title containing "Threatory"', () => {
  assert.match(html, /<title>[^<]*Threatory[^<]*<\/title>/)
})
