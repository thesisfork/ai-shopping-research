import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const src = path.resolve(here, '../../竞品调研')
const dest = path.resolve(here, '../src/content')

fs.mkdirSync(dest, { recursive: true })

const files = fs.readdirSync(src).filter((f) => f.endsWith('.md'))
let changed = 0
for (const file of files) {
  const from = path.join(src, file)
  const to = path.join(dest, file)
  const next = fs.readFileSync(from)
  const prev = fs.existsSync(to) ? fs.readFileSync(to) : null
  if (!prev || !prev.equals(next)) {
    fs.writeFileSync(to, next)
    changed++
  }
}

// remove stale copies
for (const file of fs.readdirSync(dest)) {
  if (file.endsWith('.md') && !files.includes(file)) fs.unlinkSync(path.join(dest, file))
}

console.log(`[content] ${files.length} docs synced, ${changed} updated`)
