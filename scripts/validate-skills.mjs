#!/usr/bin/env node
// Validates every skills/<category>/<name>/SKILL.md and the Claude Code marketplace manifest.
// Usage: node scripts/validate-skills.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, relative, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const skillsDir = join(root, 'skills')
const errors = []
const warnings = []

function findSkillFiles(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry)
    if (statSync(p).isDirectory()) out.push(...findSkillFiles(p))
    else if (entry === 'SKILL.md') out.push(p)
  }
  return out
}

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  if (!m) return null
  const data = {}
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (kv) data[kv[1]] = kv[2].replace(/^['"]|['"]$/g, '').trim()
  }
  return { data, body: text.slice(m[0].length) }
}

function checkFences(body, file) {
  // CommonMark rules: inside a fence, only a fence of the same character, at least as long,
  // with no info string closes it. Everything else (including shorter fences) is content.
  let open = null
  let openedAt = 0
  body.split(/\r?\n/).forEach((line, i) => {
    const f = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/)
    if (!f) return
    const [, fence, info] = f
    if (!open) { open = fence; openedAt = i + 1 }
    else if (fence[0] === open[0] && fence.length >= open.length && info.trim() === '') open = null
  })
  if (open) errors.push(`${file}: unclosed code fence ${open} opened at body line ${openedAt}`)
}

const files = findSkillFiles(skillsDir)
const names = new Map()

for (const file of files) {
  const rel = relative(root, file)
  const text = readFileSync(file, 'utf8')
  const fm = parseFrontmatter(text)
  if (!fm) { errors.push(`${rel}: missing YAML frontmatter`); continue }
  const { name, description } = fm.data
  const folder = dirname(file).split(/[\\/]/).pop()

  if (!name) errors.push(`${rel}: missing "name"`)
  else {
    if (name !== folder) errors.push(`${rel}: name "${name}" must match folder "${folder}"`)
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) errors.push(`${rel}: name must be kebab-case`)
    if (name.length > 64) errors.push(`${rel}: name longer than 64 characters`)
    if (!name.startsWith('slidev-')) warnings.push(`${rel}: name should start with "slidev-"`)
    if (names.has(name)) errors.push(`${rel}: duplicate name (also in ${names.get(name)})`)
    names.set(name, rel)
  }
  if (!description) errors.push(`${rel}: missing "description"`)
  else {
    if (description.length > 1024) errors.push(`${rel}: description longer than 1024 characters`)
    if (description.length < 60) warnings.push(`${rel}: description is very short; say what AND when`)
    if (/[<>]/.test(description)) errors.push(`${rel}: description must not contain angle brackets`)
  }
  if (!/^#\s+\S/m.test(fm.body)) errors.push(`${rel}: body needs a level-1 heading`)
  const lines = text.split(/\r?\n/).length
  if (lines > 500) warnings.push(`${rel}: ${lines} lines; consider splitting (target 80-250)`)
  checkFences(fm.body, rel)
}

// Marketplace manifest
const manifestPath = join(root, '.claude-plugin', 'marketplace.json')
if (!existsSync(manifestPath)) errors.push('.claude-plugin/marketplace.json is missing')
else {
  let manifest
  try { manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) }
  catch (e) { errors.push(`marketplace.json is not valid JSON: ${e.message}`) }
  if (manifest) {
    if (!manifest.name || !manifest.owner || !Array.isArray(manifest.plugins))
      errors.push('marketplace.json needs "name", "owner" and "plugins"')
    const declared = new Set()
    for (const plugin of manifest.plugins ?? []) {
      for (const s of plugin.skills ?? []) {
        declared.add(s)
        if (!existsSync(join(root, s, 'SKILL.md'))) errors.push(`marketplace.json: ${s} has no SKILL.md`)
      }
    }
    for (const file of files) {
      const p = './' + relative(root, dirname(file)).split(/[\\/]/).join('/')
      if (!declared.has(p)) errors.push(`marketplace.json: ${p} is not listed in any plugin "skills" array`)
    }
  }
}

for (const w of warnings) console.warn(`⚠️  ${w}`)
if (errors.length) {
  for (const e of errors) console.error(`❌ ${e}`)
  console.error(`\n${errors.length} error(s) in ${files.length} skill(s).`)
  process.exit(1)
}
console.log(`✅ ${files.length} skills validated, marketplace manifest OK.`)
