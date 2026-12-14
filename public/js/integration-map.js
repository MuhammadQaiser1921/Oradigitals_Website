// Integration map (components/integration-map.ejs): draws the lines, sends the signals, tilts the 3D clusters.
(function () {
  var map = document.querySelector('[data-imap]')
  if (!map) return
  var svg = map.querySelector('.imap-lines')
  var routes = JSON.parse(map.getAttribute('data-routes'))
  var sources = JSON.parse(map.getAttribute('data-sources'))
  var oracle = map.querySelector('[data-node="oracle"]')
  var twoWay = JSON.parse(map.getAttribute('data-two-way') || '[]')
  var NS = 'http://www.w3.org/2000/svg'
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  var wide = window.matchMedia('(min-width: 900px)')
  var edges = {}
  var timer = null
  var running = false
  var onScreen = false
  // Lines draw themselves in, one after another, the first time the map scrolls into view
  var drawn = reduceMotion.matches
  var drawing = false

  // Position inside the map from layout offsets, not the screen, so it stays right while the 3D view tilts the board
  function box(el) {
    var x = 0, y = 0, n = el
    while (n && n !== map) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent }
    if (n !== map) {
      var m = map.getBoundingClientRect(), r = el.getBoundingClientRect()
      x = r.left - m.left; y = r.top - m.top
    }
    var w = el.offsetWidth, h = el.offsetHeight
    return { left: x, right: x + w, top: y, bottom: y + h, mid: y + h / 2 }
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)) }

  // Loose S-shaped curve from a (x1, y1) to b (x2, y2). `seed` bends each line a little differently, so the
  // lines look drawn by hand rather than ruled; the same seed always gives the same curve.
  function curve(x1, y1, x2, y2, seed) {
    var dx = x2 - x1
    var wob = ((Math.round(seed * 7) % 9) - 4) * 5
    return 'M' + x1 + ' ' + y1 + 'C' + (x1 + dx * 0.5) + ' ' + (y1 + wob) + ' ' + (x2 - dx * 0.5) + ' ' + (y2 - wob) + ' ' + x2 + ' ' + y2
  }

  // Arrowhead at (x, y) pointing along (dx, dy)
  function arrow(x, y, dx, dy) {
    var px = -dy, py = dx
    return 'M' + (x - dx + px * 4) + ' ' + (y - dy + py * 4) + 'L' + (x + dx * 5) + ' ' + (y + dy * 5) + 'L' + (x - dx - px * 4) + ' ' + (y - dy - py * 4)
  }

  // One line from the Oracle box to each middleware box, and one from each middleware box to each group box it serves
  function layout() {
    svg.innerHTML = ''
    edges = {}
    if (!wide.matches) return
    var w = map.offsetWidth, h = map.offsetHeight
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h)
    var pairs = []
    routes.forEach(function (r) {
      pairs.push(['oracle', r.path[0], '[data-node="' + r.path[0] + '"]'])
      pairs.push([r.path[0], r.group, '[data-group="' + r.group + '"]'])
    })
    // Lines into the same box arrive spread over its height
    var incoming = {}
    pairs.forEach(function (p) {
      var key = p[0] + '>' + p[1]
      if (edges[key]) return
      edges[key] = { from: p[0], to: p[1], sel: p[2] }
      ;(incoming[p[1]] = incoming[p[1]] || []).push(key)
    })
    var defs = document.createElementNS(NS, 'defs')
    svg.appendChild(defs)
    Object.keys(edges).forEach(function (key, i) {
      var e = edges[key]
      e.order = i
      var fromEl = map.querySelector('[data-node="' + e.from + '"]')
      var a = box(fromEl)
      var b = box(map.querySelector(e.sel))
      var ins = incoming[e.to]
      var y2 = ins.length > 1 ? b.top + (b.bottom - b.top) * (ins.indexOf(key) + 1) / (ins.length + 1) : b.mid
      // Leave straight across when the target sits beside the box, otherwise from the box's middle
      var y1 = clamp(y2, a.top + 14, a.bottom - 14)
      if (y1 !== y2) y1 = a.mid
      // A different seed per box, so each line bends its own way
      var col = map.querySelectorAll(fromEl.classList.contains('imap-source') ? '.imap-source' : '.imap-mid')
      var idx = Array.prototype.indexOf.call(col, fromEl)
      var xm = a.right + (b.left - a.right) * (col.length > 1 ? 0.3 + 0.4 * idx / (col.length - 1) : 0.5)
      var path = document.createElementNS(NS, 'path')
      var x1 = e.from === 'oracle' && twoWay.indexOf(e.to) !== -1 ? a.right + 6 : a.right
      var end = { x: b.left - 6, y: y2, dx: 1, dy: 0 }
      var d = curve(x1, y1, end.x, end.y, xm + y2)
      // Clusters are packed tightly, so a line threads through the gaps between them: it curves to the edge
      // of the cluster area, then runs along a gap that is clear all the way to its cluster
      if (e.sel.indexOf('data-group') !== -1) {
        var target = map.querySelector(e.sel)
        var others = Array.prototype.filter.call(map.querySelectorAll('.imap-group'), function (g) { return g !== target }).map(box)
        var gx = box(map.querySelector('.imap-targets')).left - 10
        var clear = function (y, xa, xb) {
          return !others.some(function (r) { return y > r.top - 8 && y < r.bottom + 8 && r.right > xa && r.left < xb })
        }
        // 1. Straight in from the left, at the clear height nearest the line's own
        var best = null
        for (var yy = b.top + 16; yy <= b.bottom - 16; yy += 3) {
          if (clear(yy, gx, b.left) && (best === null || Math.abs(yy - y2) < Math.abs(best - y2))) best = yy
        }
        if (best !== null) {
          end = { x: b.left - 6, y: best, dx: 1, dy: 0 }
          d = b.left - gx > 30 ? curve(x1, y1, gx, best, xm + y2) + 'L' + end.x + ' ' + best : curve(x1, y1, end.x, best, xm + y2)
        } else {
          // 2. Across a gap in the clusters in front of it, down (or up) the channel just left of it, then in
          var area = box(map.querySelector('.imap-targets'))
          var xc = b.left - 12
          var yg = null
          for (var gyy = area.top - 14; gyy <= area.bottom + 14; gyy += 3) {
            if (clear(gyy, gx, xc + 2) && (yg === null || Math.abs(gyy - b.mid) < Math.abs(yg - b.mid))) yg = gyy
          }
          if (yg === null) yg = area.bottom + 14
          var yt = clamp(yg, b.top + 18, b.bottom - 18)
          var s = yt > yg ? 1 : -1
          end = { x: b.left - 6, y: yt, dx: 1, dy: 0 }
          d = curve(x1, y1, gx, yg, xm + y2) + 'L' + (xc - 8) + ' ' + yg
          d += Math.abs(yt - yg) > 16
            ? 'Q' + xc + ' ' + yg + ' ' + xc + ' ' + (yg + s * 8) + 'L' + xc + ' ' + (yt - s * 8) + 'Q' + xc + ' ' + yt + ' ' + (xc + 6) + ' ' + yt + 'L' + end.x + ' ' + yt
            : 'L' + end.x + ' ' + yt
        }
      }
      path.setAttribute('d', d)
      path.setAttribute('class', 'imap-line')
      svg.appendChild(path)
      // Not drawn yet: the line shows through a mask whose solid stroke grows along it
      if (!drawn) {
        var mask = document.createElementNS(NS, 'mask')
        mask.setAttribute('id', 'imap-mask-' + i)
        mask.setAttribute('maskUnits', 'userSpaceOnUse')
        var reveal = document.createElementNS(NS, 'path')
        reveal.setAttribute('d', d)
        reveal.setAttribute('class', 'imap-reveal')
        var len = path.getTotalLength()
        reveal.style.strokeDasharray = len + ' ' + (len + 20)
        reveal.style.strokeDashoffset = len
        mask.appendChild(reveal)
        defs.appendChild(mask)
        path.setAttribute('mask', 'url(#imap-mask-' + i + ')')
        e.reveal = reveal
      }
      var tip = document.createElementNS(NS, 'path')
      tip.setAttribute('d', arrow(end.x, end.y, end.dx, end.dy))
      tip.setAttribute('class', 'imap-tip')
      if (!drawn) tip.style.opacity = '0'
      svg.appendChild(tip)
      e.path = path
      e.tip = tip
      // Two-way link (Oracle and the OMS): a second arrowhead points back into the Oracle box
      if (x1 !== a.right) {
        var back = document.createElementNS(NS, 'path')
        back.setAttribute('d', 'M' + (a.right + 7) + ' ' + (y1 - 4) + 'L' + (a.right + 1) + ' ' + y1 + 'L' + (a.right + 7) + ' ' + (y1 + 4))
        back.setAttribute('class', 'imap-tip')
        if (!drawn) back.style.opacity = '0'
        svg.appendChild(back)
        e.back = back
      }
    })
  }

  // Several signals can light the same box or line at once, so each keeps a count and stays lit until the
  // last signal using it has finished
  function light(els, on) {
    els.forEach(function (el) {
      if (!el) return
      el.imapLit = Math.max(0, (el.imapLit || 0) + (on ? 1 : -1))
      el.classList.toggle('is-live', el.imapLit > 0)
    })
  }

  // Moves an orange dot along a line (backwards when reverse is set), then calls done
  function travel(edge, done, reverse) {
    light([edge.path, reverse ? edge.back : edge.tip], true)
    if (reduceMotion.matches) { setTimeout(done, 500); return }
    var len = edge.path.getTotalLength()
    var dot = document.createElementNS(NS, 'circle')
    dot.setAttribute('r', '5')
    dot.setAttribute('class', 'imap-signal')
    svg.appendChild(dot)
    var start = null, dur = Math.max(600, len * 2.2)
    function step(t) {
      if (start === null) start = t
      var k = Math.min(1, (t - start) / dur)
      var p = edge.path.getPointAtLength(len * (reverse ? 1 - k : k))
      dot.setAttribute('cx', p.x)
      dot.setAttribute('cy', p.y)
      if (k < 1) requestAnimationFrame(step)
      else { dot.remove(); done() }
    }
    requestAnimationFrame(step)
  }

  function send() {
    // A random route, starting from EBS or Fusion at random (both connect to every system)
    var r = routes[Math.floor(Math.random() * routes.length)]
    var src = sources[Math.floor(Math.random() * sources.length)]
    var nodes = [src].concat(r.path).map(function (id) { return map.querySelector('[data-node="' + id + '"]') })
    var group = map.querySelector('[data-group="' + r.group + '"]')
    var lit = []
    function on(els) { light(els, true); lit = lit.concat(els) }
    function finish() { setTimeout(function () { light(lit, false) }, 1400) }
    // About one signal in three on a two-way link runs the other way: from the OMS into Oracle
    if (twoWay.indexOf(r.path[0]) !== -1 && Math.random() < 0.35) {
      var back = edges['oracle>' + r.path[0]]
      on([nodes[1]])
      if (!wide.matches || !back) {
        setTimeout(function () { on([oracle, nodes[0]]); finish() }, 600)
        return
      }
      lit = lit.concat([back.path, back.back])
      travel(back, function () { on([oracle, nodes[0]]); finish() }, true)
      return
    }
    on([oracle, nodes[0]])
    if (!wide.matches) {
      // Phones: no lines, the boxes light up one after the other
      setTimeout(function () { on([nodes[1]]) }, 500)
      setTimeout(function () { on([group, nodes[2]]); finish() }, 1000)
      return
    }
    var e1 = edges['oracle>' + r.path[0]], e2 = edges[r.path[0] + '>' + r.group]
    if (!e1 || !e2) return
    lit = lit.concat([e1.path, e1.tip, e2.path, e2.tip])
    travel(e1, function () {
      on([nodes[1]])
      travel(e2, function () { on([group, nodes[2]]); finish() })
    })
  }

  // Every 5 seconds two or three signals set off a moment apart, each on its own random route
  function burst() {
    var count = 2 + Math.floor(Math.random() * 2)
    for (var i = 0; i < count; i++) setTimeout(send, i * 450)
  }

  // Oracle to the middleware first, then on to the clusters; signals start once every line is in
  function drawIn() {
    drawing = true
    var keys = Object.keys(edges)
    var first = keys.filter(function (k) { return edges[k].from === 'oracle' })
    var rest = keys.filter(function (k) { return edges[k].from !== 'oracle' })
    var STEP = 110, DUR = 650
    var last = 0
    first.concat(rest).forEach(function (k, n) {
      var e = edges[k]
      var delay = n * STEP + (e.from === 'oracle' ? 0 : 250)
      last = Math.max(last, delay + DUR)
      if (e.reveal) {
        e.reveal.style.transition = 'stroke-dashoffset ' + DUR + 'ms cubic-bezier(0.22, 1, 0.36, 1) ' + delay + 'ms'
        e.reveal.getBoundingClientRect()
        e.reveal.style.strokeDashoffset = '0'
      }
      ;[e.tip, e.back].forEach(function (t) {
        if (!t) return
        t.style.transition = 'opacity 200ms ease ' + (delay + DUR - 150) + 'ms'
        t.style.opacity = '1'
      })
    })
    setTimeout(function () {
      drawn = true
      drawing = false
      // Drop the masks so later redraws (resizes) are plain lines
      Object.keys(edges).forEach(function (k) { var e = edges[k]; if (e.path) e.path.removeAttribute('mask'); [e.tip, e.back].forEach(function (t) { if (t) t.style.cssText = '' }) })
      update()
    }, last + 100)
  }

  function update() {
    if (!drawn) {
      if (onScreen && !drawing && wide.matches) drawIn()
      if (wide.matches) return
      drawn = true
    }
    var should = onScreen && !document.hidden
    if (should && !running) { running = true; setTimeout(burst, 800); timer = setInterval(burst, 5000) }
    if (!should && running) { running = false; clearInterval(timer) }
  }

  layout()
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(map)
  else window.addEventListener('resize', layout)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) { onScreen = entries[0].isIntersecting; update() }, { threshold: 0.25 }).observe(map)
  } else { onScreen = true }
  document.addEventListener('visibilitychange', update)
  update()

  // 3D view: the pointer turns the cluster it is over a little; it settles back when the pointer leaves
  if (map.classList.contains('imap-3d') && !reduceMotion.matches) {
    Array.prototype.forEach.call(map.querySelectorAll('.imap-node, .imap-group'), function (el) {
      var frame = 0
      el.addEventListener('pointermove', function (e) {
        if (!wide.matches || e.pointerType === 'touch') return
        var r = el.getBoundingClientRect()
        var px = (e.clientX - r.left) / r.width - 0.5
        var py = (e.clientY - r.top) / r.height - 0.5
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(function () {
          el.style.setProperty('--imap-ry', (px * 14).toFixed(2) + 'deg')
          el.style.setProperty('--imap-rx', (14 - py * 12).toFixed(2) + 'deg')
        })
      })
      el.addEventListener('pointerleave', function () {
        el.style.removeProperty('--imap-ry')
        el.style.removeProperty('--imap-rx')
      })
    })
  }
})()
