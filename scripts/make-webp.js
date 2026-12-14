// Makes a .webp copy next to every JPG/PNG photo and logo under public/images, using headless Chrome's encoder
// (no image library needed). The server sends the .webp to browsers that accept it (see server.js), so pages
// keep their .jpg/.png URLs. Social-share images (public/images/share) stay as they are: link previews
// need JPG/PNG. A .webp is only kept when it is smaller than the original.
// Run with the site running on port 3000: npm run webp
const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')
const os = require('os')

const ROOT = path.join(__dirname, '..', 'public', 'images')
const BASE = process.env.SITE_URL || 'http://localhost:3000'
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9393
const QUALITY = 0.8
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function images(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name)
    if (d.isDirectory()) return d.name === 'share' ? [] : images(p)
    return /\.(jpe?g|png)$/i.test(d.name) ? [p] : []
  })
}

async function main() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'webp-'))
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
  try {
    let target
    for (let i = 0; i < 40 && !target; i++) {
      try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((t) => t.type === 'page') } catch { await sleep(250) }
    }
    const ws = new WebSocket(target.webSocketDebuggerUrl)
    await new Promise((r) => ws.addEventListener('open', r))
    let id = 0
    const pending = new Map()
    ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id) } })
    const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
    const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value
    // Same origin as the images, so the canvas can be read back
    await send('Page.navigate', { url: `${BASE}/robots.txt` })
    await sleep(1500)

    let before = 0, after = 0
    for (const file of images(ROOT)) {
      const url = '/public/images/' + path.relative(ROOT, file).split(path.sep).join('/')
      const b64 = await evaluate(`(async () => {
        const res = await fetch(${JSON.stringify(url)}, { headers: { Accept: 'image/png,image/jpeg' } })
        const bmp = await createImageBitmap(await res.blob())
        const c = new OffscreenCanvas(bmp.width, bmp.height)
        c.getContext('2d').drawImage(bmp, 0, 0)
        const out = await c.convertToBlob({ type: 'image/webp', quality: ${QUALITY} })
        const bytes = new Uint8Array(await out.arrayBuffer())
        let s = ''
        for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000))
        return btoa(s)
      })()`)
      const webp = Buffer.from(b64 || '', 'base64')
      const size = fs.statSync(file).size
      const out = file.replace(/\.(jpe?g|png)$/i, '.webp')
      if (webp.length && webp.length < size) {
        fs.writeFileSync(out, webp)
        before += size; after += webp.length
        console.log(`${url}  ${Math.round(size / 1024)} KB -> ${Math.round(webp.length / 1024)} KB`)
      } else if (fs.existsSync(out)) fs.unlinkSync(out)
    }
    console.log(`Total: ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB`)
    ws.close()
  } finally { chrome.kill() }
}
main().catch((e) => { console.error(e); process.exit(1) })
