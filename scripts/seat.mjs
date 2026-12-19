import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

// 앱의 TypeScript를 그대로 불러오기 위해 Vite를 쓴다. 포트는 열지 않는다.
// 설정 파일을 읽으면 임시 파일을 쓰므로, 읽기 전용 환경에서도 되도록 쓰지 않는다.
const vite = await createServer({
  root: fileURLToPath(new URL('../', import.meta.url)),
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
})

try {
  const { runSeatQuery } = await vite.ssrLoadModule('/src/data/seatQuery.ts')
  const args = process.argv.slice(2)
  const { text, data } = await runSeatQuery(args.filter((arg) => arg !== '--json'))
  console.log(args.includes('--json') ? JSON.stringify(data, null, 2) : text)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  await vite.close()
}
