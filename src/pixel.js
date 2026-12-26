// Pixel painting primitives and the bakery's shared palette.
const W = 416,
  H = 248,
  ink = '#30182a',
  dark = '#481f2a',
  plum = '#6b2934',
  wood = '#984532',
  oak = '#c06336',
  topaz = '#ed9651',
  honey = '#ffca68',
  butter = '#fff09a',
  milk = '#fff6d5',
  pale = '#fff9ef',
  berry = '#e33340',
  rose = '#ff6854',
  leaf = '#236252',
  mint = '#5bc78b'
const { floor, round, sin, cos, PI, min, max, abs } = Math
let g,
  seed = 3741
function rnd() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
function pick(a) {
  return a[floor(rnd() * a.length)]
}
function surface(w = W, h = H) {
  let c = document.createElement('canvas')
  c.width = w
  c.height = h
  g = c.getContext('2d')
  g.imageSmoothingEnabled = false
  return c
}
function r(x, y, w, h, color) {
  g.fillStyle = color
  g.fillRect(round(x), round(y), round(w), round(h))
}
function px(x, y, color) {
  r(x, y, 1, 1, color)
}
function box(x, y, w, h, color, n = 1) {
  r(x + n, y, w - 2 * n, h, color)
  r(x, y + n, w, h - 2 * n, color)
}
function line(x, y, a, b, color, w = 1) {
  const n = max(1, abs(x - a), abs(y - b))
  for (let i = 0; i <= n; i++) r(x + ((a - x) * i) / n, y + ((b - y) * i) / n, w, w, color)
}
function oval(x, y, a, b, color) {
  for (let j = -b; j <= b; j++) {
    const k = round(a * Math.sqrt(1 - (j / (b + 0.25)) ** 2))
    r(x - k, y + j, 2 * k + 1, 1, color)
  }
}
function halo(x, y, size, color, opacity) {
  const q = g.createRadialGradient(x, y, 0, x, y, size)
  q.addColorStop(0, color)
  q.addColorStop(1, color + '00')
  g.save()
  g.globalAlpha *= opacity
  r(x - size, y - size, size * 2, size * 2, q)
  g.restore()
}
function grad(x, y, w, h, ...colors) {
  const q = g.createLinearGradient(x, y, x, y + h)
  colors.forEach((c, i) => q.addColorStop(i / (colors.length - 1), c))
  r(x, y, w, h, q)
}
function spark(x, y, c, s = 2) {
  r(x - s, y, 2 * s + 1, 1, c)
  r(x, y - s, 1, 2 * s + 1, c)
  px(x, y, milk)
}
function heart(x, y, c = berry) {
  const rows = [0, 3, 4, 4, 3, 2, 1, 0]
  for (let j = 1; j <= 7; j++) r(x - rows[j] - 1, y + j - 5, rows[j] * 2 + 3, 3, ink)
  for (let j = 1; j <= 7; j++) r(x - rows[j], y + j - 4, rows[j] * 2 + 1, 1, c)
  r(x - 1, y - 4, 3, 1, ink)
  px(x, y - 3, ink)
  r(x - 3, y - 2, 2, 1, milk)
}
function blit(image, x, y, s = 1) {
  g.drawImage(image, round(x), round(y), image.width * s, image.height * s)
}
function centered(image, x, y, s = 1) {
  blit(image, x - (image.width * s) / 2, y - (image.height * s) / 2, s)
}
function cat(name, pose, x, y, s = 2, flip = false) {
  const pic = frames[name + '_' + pose]
  g.save()
  g.translate(round(x), round(y))
  if (flip) g.scale(-1, 1)
  blit(pic, -14 * s, -22 * s, s)
  g.restore()
}
function chef(x, y) {
  for (let [j, c] of [
    [1, ink],
    [0, '#c98870'],
    [-1, '#f8cf9d'],
  ]) {
    box(x - 10, y - 8 + j, 21, 10, c, 2)
    for (let [a, b] of [
      [-7, -8],
      [7, -8],
      [0, -11],
    ])
      oval(x + a, y + b + j, 6, 5, c)
  }
  for (let [a, b] of [
    [-7, -9],
    [7, -9],
    [0, -12],
  ])
    oval(x + a, y + b, 5, 4, pale)
  r(x - 9, y - 5, 19, 5, milk)
  r(x - 8, y - 3, 13, 2, pale)
  r(x - 6, y - 7, 2, 2, '#ffdab2')
  r(x + 6, y - 7, 2, 2, '#ffdab2')
}
// Each recipe's silhouette, icing and garnish remain readable at 1x.
function pastry(kind, baked = true) {
  const img = surface(23, 23)
  const crust = baked ? '#af4a23' : '#ba764a',
    base = baked ? '#ed8a30' : '#e7ac72',
    frost = baked ? '#ffcd67' : '#f6d693'
  if (kind === 0) {
    for (let [j, col] of [
      [2, dark],
      [1, crust],
      [0, base],
    ]) {
      oval(11, 11 + j, 9, 7, col)
      oval(5, 6 + j, 4, 4, col)
      oval(17, 6 + j, 4, 4, col)
    }
    oval(5, 6, 3, 3, frost)
    oval(17, 6, 3, 3, frost)
    oval(11, 11, 8, 6, frost)
    r(4, 5, 3, 2, rose)
    r(16, 5, 3, 2, rose)
    if (baked) {
      oval(11, 14, 4, 2, milk)
      r(7, 10, 2, 3, dark)
      r(14, 10, 2, 3, dark)
      r(10, 13, 3, 1, plum)
      px(11, 14, dark)
      r(5, 13, 2, 1, rose)
      r(16, 13, 2, 1, rose)
    }
  } else if (kind === 1) {
    for (let [j, col] of [
      [2, dark],
      [1, crust],
      [0, base],
    ]) {
      oval(11, 10 + j, 9, 8, col)
      oval(11, 8 + j, 8, 7, col)
    }
    oval(11, 9, 8, 7, frost)
    if (baked) {
      oval(11, 9, 8, 6, '#cf3854')
      oval(11, 8, 8, 6, '#ff7e8a')
      for (let i = 0; i < 6; i++) r(4 + i * 3, 10, 2, 3 + (i % 3), '#ff7e8a')
      r(6, 6, 4, 2, '#ffc0b5')
      r(5, 8, 2, 1, milk)
      for (let [a, b, c] of [
        [5, 11, honey],
        [10, 12, pale],
        [15, 6, milk],
        [14, 11, leaf],
        [9, 4, milk],
        [15, 9, honey],
        [12, 5, leaf],
      ])
        r(a, b, 2, 1, c)
    }
    oval(11, 9, 3, 3, crust)
    oval(11, 10, 2, 2, ink)
    r(10, 8, 3, 1, oak)
  } else {
    const rows = [1, 1, 2, 2, 3, 3, 10, 10, 9, 8, 7, 6, 5, 5, 6, 6, 7, 7, 7]
    for (let [j, c] of [
      [2, ink],
      [1, crust],
      [0, base],
    ]) {
      rows.forEach((v, i) => {
        let gap = (i - 14) * 2 - 1
        if (gap <= 0) r(11 - v, 1 + j + i, 2 * v + 1, 1, c)
        else {
          r(11 - v, 1 + j + i, v - gap + 1, 1, c)
          r(11 + gap, 1 + j + i, v - gap + 1, 1, c)
        }
      })
    }
    for (let i = 1; i < 17; i++) {
      const v = rows[i] - 1
      if (i < 14) r(11 - v, 1 + i, 2 * v + 1, 1, frost)
      else for (let a of [-1, 1]) r(11 + a * (i - 11) - 1, 1 + i, 3, 1, frost)
    }
    if (baked) {
      for (let i = 0; i < 5; i++) {
        let a = (i * PI * 2) / 5
        line(10 + sin(a) * 4, 10 - cos(a) * 4, 10 + sin(a) * 7, 10 - cos(a) * 7, milk, 2)
      }
      oval(11, 11, 3, 3, '#bf2839')
      oval(11, 10, 2, 2, berry)
      px(10, 9, milk)
    }
  }
  return img
}
