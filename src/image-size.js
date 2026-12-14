// Reads the pixel size of a site image (JPG, PNG or SVG under /public) so templates can write width and height
// on <img> tags. The browser then reserves the right space before the image loads, so the page does not jump.
// Sizes are read from the file headers once and cached.
const fs = require('fs')
const path = require('path')

const publicDir = path.join(__dirname, '..', 'public')
const cache = new Map()

function pngSize(buf) {
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
}

function jpgSize(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null
  let i = 2
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) { i++; continue }
    const marker = buf[i + 1]
    const len = buf.readUInt16BE(i + 2)
    // Start-of-frame markers carry the size (C0-CF, except C4, C8 and CC)
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) }
    }
    i += 2 + len
  }
  return null
}

function svgSize(text) {
  const w = /<svg[^>]*\swidth=["']([\d.]+)(?:px)?["']/i.exec(text)
  const h = /<svg[^>]*\sheight=["']([\d.]+)(?:px)?["']/i.exec(text)
  if (w && h) return { width: Math.round(+w[1]), height: Math.round(+h[1]) }
  const vb = /<svg[^>]*\sviewBox=["'][\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)["']/i.exec(text)
  return vb ? { width: Math.round(+vb[1]), height: Math.round(+vb[2]) } : null
}

function imageSize(src) {
  if (typeof src !== 'string' || !src.startsWith('/public/')) return null
  const clean = src.split(/[?#]/)[0]
  if (cache.has(clean)) return cache.get(clean)
  let size = null
  const file = path.join(publicDir, clean.slice('/public/'.length))
  if (file.startsWith(publicDir + path.sep) && fs.existsSync(file)) {
    try {
      const buf = fs.readFileSync(file)
      if (/\.png$/i.test(file)) size = pngSize(buf)
      else if (/\.jpe?g$/i.test(file)) size = jpgSize(buf)
      else if (/\.svg$/i.test(file)) size = svgSize(buf.toString('utf8', 0, 4000))
    } catch (err) {
      size = null
    }
  }
  cache.set(clean, size)
  return size
}

// ` width="…" height="…"` for an <img> tag, or '' when the size is unknown
function imgSizeAttrs(src) {
  const size = imageSize(src)
  return size && size.width && size.height ? ` width="${size.width}" height="${size.height}"` : ''
}

module.exports = { imageSize, imgSizeAttrs }
