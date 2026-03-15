import net from 'net'
import { spawn } from 'child_process'

function findPort(start = 3001) {
  return new Promise((resolve) => {
    const s = net.createServer()
    s.once('error', () => resolve(findPort(start + 1)))
    s.once('listening', () => {
      s.close(() => resolve(start))
    })
    s.listen(start)
  })
}

const port = await findPort(3001)
const env = { ...process.env, PORT: String(port), API_PORT: String(port) }
const child = spawn('npx', ['concurrently', 'npm run dev:server', 'npm run dev:client'], {
  env,
  stdio: 'inherit',
})
child.on('exit', (code) => process.exit(code ?? 0))
