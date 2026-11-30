#!/usr/bin/env node
/**
 * Copies the app's own user guide into the public site (user, 2026-11-30):
 * the guide lives in the app (Help → Guide); the public /guide is a copy of
 * its **user** audience only, so the two can never drift apart. Admin and
 * super-admin guides stay inside the app.
 *
 *   npm run build:guide                      reads ../dekaerp (sibling folder)
 *   npm run build:guide -- path/to/guide.json
 *
 * Writes src/data/appGuide.js (the corpus), src/data/guideIndex.js and
 * src/data/guideStats.js (small modules for the sitemap and trust strip).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve(root, '../dekaerp/plugins/webkul/support/resources/data/guide.json')

if (!fs.existsSync(source)) {
  console.error(`Guide not found: ${source}\nPass the path to the app's guide.json.`)
  process.exit(1)
}

const categories = JSON.parse(fs.readFileSync(source, 'utf8'))

// An unmarked category is a user one, as in the app (GuideAudience defaults
// to the narrowest audience); anything else never leaves the app.
const guideCategories = categories
  .filter((category) => (category.audience ?? 'user') === 'user')
  .map(({ audience, ...category }) => category)

const total = guideCategories.reduce((sum, category) => sum + category.items.length, 0)
const banner = [
  '// ─────────────────────────────────────────────────────────────',
  '// GENERATED FILE — do not edit by hand.',
  "// Run `npm run build:guide` to copy the app's user guide again.",
  `// ${guideCategories.length} categories, ${total} articles`,
  '// ─────────────────────────────────────────────────────────────',
  '',
].join('\n')

const write = (file, body) => fs.writeFileSync(path.join(root, 'src/data', file), banner + body)

write('appGuide.js', `export const guideCategories = ${JSON.stringify(guideCategories, null, 2)};\n`)

const reference = guideCategories.filter((category) => category.source === 'reference')

write('guideStats.js', [
  `export const referenceModules = ${reference.length};`,
  `export const referencePages = ${total};`,
  '',
].join('\n'))

write('guideIndex.js', `export const referenceIndex = ${JSON.stringify(
  reference.map((category) => ({
    id: category.id,
    name: category.name,
    pages: category.items.map(({ id, title, group }) => ({ id, title, group })),
  })),
  null,
  2,
)};\n`)

console.log(`Copied ${guideCategories.length} categories, ${total} articles from ${source}`)
