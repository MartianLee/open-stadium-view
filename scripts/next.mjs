import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const path = 'docs/superpowers/plans/2026-12-16-stadium-view.md'
const plan = readFileSync(new URL(path, root), 'utf8')
const tickets = [...plan.matchAll(/^- \[([ x])\] (T\d+ .+)$/gm)]
if (!tickets.length || tickets.some(([, , line], i) => !line.startsWith('T' + String(i+1).padStart(2,'0') + ' '))) {
  throw Error('티켓 번호와 체크박스 형식을 확인하세요.')
}
const next = tickets.find(([, state]) => state === ' ')
if (!next) {
  console.log('모든 티켓 완료')
  process.exit(0)
}
const prompt = [
  'CLAUDE.md를 따르고 아래 티켓 한 장만 처리하세요.',
  next[2],
  '진행 파일은 ' + path + ' 입니다. 중단 메모를 먼저 확인하세요.',
  '검증 성공 시 해당 줄만 [x]로 바꾸고 종료하세요. 실패하면 [ ]를 유지하고 중단 메모에 원인과 재개 방법을 기록하세요. 다음 티켓은 시작하지 마세요.'
].join('\n')
console.log(prompt)
if (process.argv[2] === '--run' && process.argv.length === 3) {
  const result = spawnSync('claude', ['--model', 'opus', prompt], {
    cwd: fileURLToPath(root), stdio: 'inherit'
  })
  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
}
