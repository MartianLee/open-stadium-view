import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

// Vite loads the app's TypeScript as is. No port is opened.
// Reading a config file would write temporary files, so skip it to work on read-only systems too.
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
