// Screenshots of local pages for the design review agent (.claude/agents/design-reviewer.md).
// Opens headless Chrome, loads each page at each width, and saves one screenshot per screen height
// down the whole page into .design-review/ (ignored by git). Nothing leaves this computer.
//
// Run: node --experimental-websocket scripts/design-shots.js [pages] [widths]
//   pages  comma list of paths, default "/"            e.g. /,about,career (the leading slash is optional)
//   widths comma list of widths in px, default 1440,390
// Needs the site running on http://localhost:3000 (npm run dev) and Google Chrome installed.
const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')
const os = require('os')

const [pagesArg = '/', widthsArg = '1440,390'] = process.argv.slice(2)
const BASE = process.env.DESIGN_BASE_URL || 'http://localhost:3000'
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9411
const HEIGHT = 860
const OUT = path.join(__dirname, '..', '.design-review')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function main() {
  fs.mkdirSync(OUT, { recursive: true })
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'design-'))
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })
  try {
    let target
    for (let i = 0; i < 40 && !target; i++) {
      try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((t) => t.type === 'page') } catch { await sleep(250) }
    }
    if (!target) throw new Error('Chrome did not start')
    const ws = new WebSocket(target.webSocketDebuggerUrl)
    await new Promise((r) => ws.addEventListener('open', r))
    let id = 0
    const pending = new Map()
    ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id) } })
    const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
    const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value
    await send('Page.enable')
    // Reduced motion: counters and reveal animations show their final state, so screenshots are not caught mid-animation
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })

    for (const width of widthsArg.split(',').map(Number)) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: HEIGHT, deviceScaleFactor: 1, mobile: width < 800 })
      for (const raw of pagesArg.split(',')) {
        // Git Bash rewrites /about into C:/Program Files/Git/about; undo that, and accept paths without the slash
        const page = '/' + raw.replace(/^[a-z]:\/.*?\/git\//i, '').replace(/^\/+/, '')
        await send('Page.navigate', { url: BASE + page })
        await sleep(2500)
        let total = await evaluate('document.documentElement.scrollHeight')
        const name = (page.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-') || 'home') + `-${width}`
        let n = 0
        for (let top = 0; top < total && n < 40; top += HEIGHT - 60, n++) {
          await evaluate(`scrollTo({ top: ${top}, behavior: 'instant' })`)
          await sleep(700)
          // Pages grow as images load, so measure again on every step
          total = await evaluate('document.documentElement.scrollHeight')
          const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 72 })
          const file = path.join(OUT, `${name}-${String(n + 1).padStart(2, '0')}.jpg`)
          fs.writeFileSync(file, Buffer.from(shot.data, 'base64'))
        }
        console.log(`${page} @ ${width}px: ${n} screenshots (page height ${total}px)`)
      }
    }
    ws.close()
    console.log(`Saved in ${OUT}`)
  } finally {
    chrome.kill()
  }
}

main().catch((e) => { console.error(e.message); process.exit(1) })
