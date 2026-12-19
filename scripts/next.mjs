import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const path = 'docs/superpowers/plans/2026-12-16-stadium-view.md'
const plan = readFileSync(new URL(path, root), 'utf8')
const tickets = [...plan.matchAll(/^- \[([ x])\] (T\d+ .+)$/gm)]
if (!tickets.length || tickets.some(([, , line], i) => !line.startsWith('T' + String(i+1).padStart(2,'0') + ' '))) {
  throw Error('Check the ticket numbers and checkbox format.')
}
const next = tickets.find(([, state]) => state === ' ')
if (!next) {
  console.log('All tickets are done')
  process.exit(0)
}
const prompt = [
  'Follow CLAUDE.md and do only the one ticket below.',
  next[2],
  'The queue file is ' + path + '. Read its handoff notes first.',
  'When verification succeeds, change only that line to [x] and stop. If it fails, leave [ ] and record the cause and how to resume in the handoff notes. Do not start the next ticket.'
].join('\n')
console.log(prompt)
if (process.argv[2] === '--run' && process.argv.length === 3) {
  const result = spawnSync('claude', ['--model', 'opus', prompt], {
    cwd: fileURLToPath(root), stdio: 'inherit'
  })
  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
}
