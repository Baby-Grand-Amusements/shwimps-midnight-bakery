const lamps = [],
  lightColors = ['#ff6560', '#ffde63', '#64ecc7', '#ffcc54', '#ff8da3']
function pine(x, y, h, c) {
  r(x - 1, y - h, 3, h, c)
  for (let i = 0; i < h - 3; i++) {
    let a = round(i * 0.19 + ((i + 1) % 7) * 0.52)
    r(x - a, y - h + i, a * 2 + 1, 1, c)
    if (i % 7 === 6) r(x - a, y - h + i, round(a * 0.8), 1, '#8598c6')
  }
}
function village() {
  grad(0, 0, W, 86, '#171942', '#3c448e', '#8398d6', '#c2dafa')
  for (let i = 0; i < 95; i++) {
    let x = round(rnd() * W),
      y = round(rnd() * 54)
    if (i % 15 === 0) spark(x, y, milk, 1)
    else px(x, y, pick([pale, '#9fbcff', '#879aed']))
  }
  halo(185, 30, 23, '#ffdda0', 0.4)
  oval(185, 30, 10, 10, '#ffe18a')
  oval(185, 29, 9, 9, milk)
  oval(189, 26, 8, 8, '#41498c')
  for (let x = 0; x < W; x += 8) pine(x, 69, 18 + round(rnd() * 17), '#414987')
  for (let x = 21; x < W; x += 39) {
    const y = 55 + round(rnd() * 15),
      w = 32
    r(x - 13, y, 26, 20, pick(['#884764', '#504379', '#62427c']))
    r(x + 6, y - 15, 5, 13, '#403455')
    r(x + 5, y - 16, 7, 3, '#b2d6ff')
    for (let j = 0; j < 15; j++) {
      const a = round(j * 1.15)
      r(x - a, y - 14 + j, 2 * a + 1, 1, '#293160')
      r(x - a, y - 14 + j, max(1, 2 * a), 1, '#746da9')
      r(x - a, y - 14 + j, 4, 1, '#bdd8ff')
      r(x + a - 3, y - 14 + j, 4, 1, '#a0bdfa')
    }
    r(x - 16, y, 33, 2, '#31426e')
    r(x - 16, y - 2, 33, 2, '#cae6ff')
    for (let i of [-8, 3]) {
      box(x + i, y + 4, 6, 8, ink)
      r(x + i + 1, y + 5, 4, 6, '#ffb144')
      r(x + i + 1, y + 5, 2, 6, '#fff695')
      halo(x + i + 2, y + 7, 11, '#ffc252', 0.48)
    }
  }
  for (let x of [49, 69, 134, 165, 247, 272, 332, 365]) pine(x, 83, 34 + floor(rnd() * 14), '#294372')
  for (let x = 0; x < W; x += 19) oval(x, 82, 16, 6, '#cfedff')
  for (let x of [51, 155, 259, 363]) {
    r(x - 6, 0, 13, 85, ink)
    r(x - 4, 0, 9, 85, wood)
    r(x - 3, 0, 3, 85, topaz)
  }
  for (let x of [76, 129, 180, 233, 284, 337]) {
    r(x, 0, 3, 82, '#41263c')
    r(x, 0, 1, 82, '#94505a')
  }
  r(0, 46, W, 3, '#482943')
  r(0, 46, W, 1, '#b96a52')
  for (let x of [56, 160, 264]) {
    for (let i = 0; i < 6; i++) line(x + i, 38, x + i + 19, 19, '#e7faff18')
    for (let i = 0; i < 3; i++) line(x + 61 + i, 69, x + 80 + i, 50, '#fcefff20')
  }
}
function plank(x, y, w, h, c) {
  r(x, y, w, h, ink)
  r(x + 1, y + 1, w - 2, h - 2, c)
  r(x + 2, y + 1, w - 4, 1, '#ffb95e77')
  r(x + 2, y + h - 3, w - 4, 1, '#72273599')
  for (let j = 0; j < floor((w * h) / 90); j++) {
    let a = x + 3 + floor(rnd() * (w - 7)),
      b = y + 2 + floor(rnd() * (h - 4))
    r(a, b, min(3 + round(rnd() * 11), x + w - a - 2), 1, pick(['#75303341', '#ffde803b']))
  }
}
function bottle(x, y, kind = 0, h = 15, w = 12) {
  const [a, b, c] = [
    ['#7e203b', '#c33050', '#fe675a'],
    ['#8e432c', '#e7862f', '#ffdf60'],
    ['#205453', '#239478', '#70e4a0'],
    ['#5c3663', '#8d4881', '#e391a4'],
  ][kind]
  box(x - w / 2, y - h, w, h, ink, 2)
  box(x - w / 2 + 1, y - h + 1, w - 2, h - 2, a, 2)
  box(x - w / 2 + 2, y - h + 2, w - 4, h - 5, b)
  r(x - w / 2 + 2, y - h + 3, 2, h - 7, c)
  box(x - 3, y - h - 2, 7, 4, ink)
  r(x - 3, y - h, 7, 2, c)
  r(x - 4, y - h - 2, 9, 2, honey)
  box(x - 3, y - h + 5, 7, 5, milk)
  r(x - 1, y - h + 6, 3, 3, b)
  px(x - 3, y - h + 2, pale)
}
function cup(x, y, color = rose) {
  box(x + 3, y - 8, 7, 7, ink)
  box(x + 4, y - 7, 5, 5, honey)
  r(x + 5, y - 6, 3, 3, plum)
  box(x - 7, y - 10, 14, 11, ink, 2)
  box(x - 6, y - 9, 12, 9, plum, 2)
  box(x - 6, y - 9, 11, 8, color, 2)
  r(x - 6, y - 9, 12, 2, milk)
  r(x - 4, y - 9, 8, 1, dark)
  r(x - 5, y - 6, 1, 4, '#ffffff88')
  spark(x, y - 5, milk, 1)
}
function baguette(x, y, h, tilt = 0) {
  for (let [k, c] of [
    [5, dark],
    [4, '#c35a25'],
    [3, '#ed9134'],
    [2, '#ffbc50'],
  ]) {
    for (let i = 0; i < h; i++) {
      let a = min(k, 1 + floor(i * 0.9), 1 + floor((h - i) * 0.7))
      r(x - a + i * tilt, y - h + i, 2 * a + 1, 1, c)
    }
  }
  for (let i = 5; i < h - 2; i += 6) {
    line(x - 2 + i * tilt, y - h + i + 1, x + 2 + i * tilt, y - h + i - 1, '#a94820')
    line(x - 1 + i * tilt, y - h + i + 2, x + 2 + i * tilt, y - h + i, milk)
  }
}
function basket(x, y) {
  oval(x, y, 17, 3, '#451e2a88')
  baguette(x - 11, y - 6, 25, 0.16)
  baguette(x - 1, y - 5, 31)
  baguette(x + 12, y - 6, 27, -0.26)
  box(x - 14, y - 13, 28, 14, ink, 3)
  box(x - 12, y - 11, 24, 11, oak, 2)
  for (let a = -11; a < 11; a += 4) {
    r(x + a, y - 11, 2, 10, topaz)
    r(x + a + 2, y - 8, 2, 3, wood)
    r(x + a, y - 3, 2, 2, honey)
  }
  box(x - 16, y - 14, 32, 5, ink)
  r(x - 15, y - 13, 30, 3, topaz)
  r(x - 14, y - 13, 27, 1, honey)
}
function book(x, y, h, c) {
  r(x, y - h, 6, h, ink)
  r(x + 1, y - h + 1, 5, h - 1, c)
  r(x + 1, y - 5, 5, 1, honey)
  r(x + 1, y - h + 3, 5, 1, honey)
}
function shelf(x) {
  r(x - 1, 0, 55, 86, ink)
  for (let i = 0; i < 5; i++) {
    r(x + 1 + i * 10, 0, 9, 85, '#652c32')
    r(x + 2 + i * 10, 0, 1, 85, '#813c35')
  }
  for (let y of [18, 45, 73]) {
    r(x, y + 4, 51, 5, '#40152799')
    plank(x, y, 52, 6, oak)
  }
  r(x + 47, 0, 6, 82, dark)
  r(x + 48, 3, 3, 78, oak)
  r(x + 48, 4, 1, 74, topaz)
}
function bow(x, y) {
  for (let a of [-1, 1]) {
    line(x, y + 2, x + 5 * a, y + 9, '#8d2037', 3)
    line(x, y, x + 6 * a, y + 8, berry, 2)
    box(x + a * 5 - 5, y - 5, 10, 11, '#69182c', 2)
    box(x + a * 5 - 4, y - 4, 8, 8, berry, 2)
    box(x + a * 5 - 3, y - 3, 6, 3, rose)
    r(x + a * 5 - 2, y, 4, 2, '#a31c38')
  }
  box(x - 3, y - 3, 7, 7, '#972038')
  box(x - 2, y - 2, 5, 5, rose)
  r(x - 1, y - 2, 3, 2, honey)
}
function garland(x, a, w, sag) {
  for (let j = 0; j <= w; j += 3) {
    let b = a + round(sag * sin((j / w) * PI))
    box(x + j - 5, b - 4, 11, 11, '#102e35', 3)
    box(x + j - 4, b - 4, 9, 8, leaf, 2)
    if (j % 2 === 0) {
      line(x + j - 4, b - 5, x + j, b - 1, '#388555', 2)
      line(x + j + 1, b - 1, x + j + 3, b - 4, '#619f53', 2)
    }
  }
  for (let j = 5; j <= w - 4; j += 11) {
    let b = a + round(sag * sin((j / w) * PI)),
      c = pick(lightColors)
    box(x + j - 2, b + 1, 5, 6, ink)
    box(x + j - 1, b + 2, 3, 4, c)
    r(x + j, b + 2, 1, 2, milk)
    lamps.push([x + j, b + 4, c])
    box(x + j - 6, b - 2, 3, 3, berry)
    px(x + j - 6, b - 2, rose)
  }
}
function pendant(x) {
  r(x - 1, 5, 3, 27, ink)
  r(x, 10, 1, 18, '#ffb746')
  box(x - 4, 24, 9, 6, ink)
  r(x - 3, 25, 7, 4, topaz)
  halo(x, 45, 29, '#ffb534', 0.72)
  oval(x, 41, 6, 7, '#fd9f38')
  oval(x, 41, 5, 6, butter)
  oval(x, 41, 3, 4, milk)
  for (let j = 0; j < 11; j++) {
    let a = 5 + round(0.72 * j)
    r(x - a, 28 + j, 2 * a + 1, 2, ink)
    r(x - a + 2, 28 + j, 2 * a - 3, 1, '#944128')
    r(x - a + 3, 28 + j, a, 1, topaz)
    r(x - a + 5, 28 + j, 2, 1, honey)
  }
  box(x - 14, 37, 29, 5, ink)
  r(x - 13, 38, 27, 2, honey)
}
function checker(x, y, w, h) {
  box(x - 1, y - 1, w + 2, h + 2, plum)
  r(x, y, w, h, '#ffd998')
  for (let i = 0; i < w; i += 5)
    for (let j = 0; j < h; j += 4)
      r(
        x + i,
        y + j,
        min(w - i, 5),
        min(h - j, 4),
        ['#ffe6a6', '#ef7d61', '#c63e45'][((i / 5) % 2) + ((j / 4) % 2)]
      )
}
function holly(x, y) {
  for (let a of [-1, 1]) {
    line(x, y, x + a * 7, y - 5, leaf, 4)
    line(x, y, x + a * 6, y + 4, leaf, 3)
    line(x, y, x + a * 6, y - 4, mint)
  }
  for (let [i, j] of [
    [-2, 0],
    [2, -1],
    [1, 3],
  ]) {
    oval(x + i, y + j, 2, 2, '#a71d32')
    oval(x + i, y + j - 1, 2, 1, berry)
    px(x + i, y + j - 2, milk)
  }
}
function jars(x, y) {
  box(x - 16, y - 21, 32, 22, dark, 4)
  box(x - 15, y - 20, 30, 19, '#b8734f', 4)
  box(x - 14, y - 19, 28, 15, '#f7ca85', 4)
  box(x - 13, y - 18, 25, 10, milk, 4)
  box(x - 17, y - 23, 34, 5, ink, 2)
  r(x - 14, y - 22, 28, 3, oak)
  r(x - 13, y - 22, 24, 1, honey)
  r(x - 11, y - 26, 21, 3, '#e8bb79')
  box(x - 7, y - 18, 14, 13, '#a25338', 2)
  line(x - 4, y - 11, x + 2, y - 15, honey, 2)
  line(x - 4, y - 8, x + 4, y - 13, honey, 2)
  r(x + 6, y - 16, 1, 7, butter)
}
function bowl(x, y) {
  line(x - 1, y - 9, x + 17, y - 31, ink, 4)
  line(x, y - 9, x + 18, y - 30, oak, 2)
  oval(x, y, 17, 4, '#40192999')
  box(x - 12, y - 9, 24, 10, ink, 3)
  box(x - 16, y - 14, 32, 11, ink, 3)
  box(x - 13, y - 11, 26, 8, '#347e72', 2)
  box(x - 10, y - 6, 20, 6, '#215061', 2)
  r(x - 9, y - 7, 11, 2, '#6ac397')
  box(x - 17, y - 15, 34, 5, ink)
  r(x - 15, y - 14, 30, 3, mint)
  for (let i = -10; i < 14; i += 7) {
    oval(x + i, y - 15, 4, 3, '#e9a06e')
    oval(x + i - 1, y - 16, 3, 2, milk)
  }
}
function backdrop() {
  const c = surface()
  village()
  shelf(0)
  shelf(366)
  for (let i = 0; i < 3; i++) {
    bottle(8 + i * 14, 45, i, 15 + i * 2)
    bottle(377 + i * 14, 73, 3 - i, 17 - i * 2)
  }
  for (let i = 0; i < 4; i++)
    book(371 + 6 * i, 45, 17 + (i % 3) * 3, [leaf, berry, '#537da0', '#cb7029'][i])
  cup(404, 45, mint)
  cup(10, 73, rose)
  cup(26, 73, mint)
  cup(26, 62, honey)
  bottle(40, 73, 1, 16, 10)
  for (let x of [0, 363]) r(x, 0, 53, 5, wood)
  plank(0, 0, W, 12, wood)
  plank(0, 77, W, 7, wood)
  for (let x of [0, 104, 208, 312]) garland(x, 0, 104, 11)
  for (let x of [155, 259]) pendant(x)
  for (let x of [10, 104, 208, 312, 405]) bow(x, 10)
  // Honey oak serving counter with three cloths.
  for (let j = 0; j < 3; j++) plank(-2, 82 + j * 6, W + 4, 7, j === 0 ? '#c67443' : '#e39754')
  plank(-2, 100, W + 4, 9, wood)
  r(0, 100, W, 2, honey)
  r(0, 108, W, 2, ink)
  for (let x of spots) {
    checker(x - 27, 89, 55, 15)
    r(x - 27, 103, 55, 3, '#a73437')
    for (let i = -27; i < 28; i += 5) r(x + i, 105, 3, 2, milk)
    oval(x, 96, 18, 4, '#78263388')
    oval(x, 94, 18, 4, plum)
    oval(x, 94, 16, 3, '#edb77d')
    oval(x, 93, 15, 3, milk)
    oval(x, 93, 11, 2, '#e9af72')
  }
  basket(22, 98)
  cup(48, 98, berry)
  cup(365, 98, leaf)
  basket(394, 98)
  for (let x of [155, 259]) {
    oval(x, 96, 12, 3, '#82402c')
    cup(x, 94, x === 155 ? '#ef6552' : '#57abc5')
    holly(x, 99)
  }
  // A clear aisle, with worn honey-coloured floorboards.
  for (let j = 0; j < 8; j++) {
    let y = 110 + j * 13
    for (let i = -1; i < 7; i++) {
      let x = i * 67 + (j % 3) * 22
      r(x, y, 67, 13, '#ab5b41')
      r(x + 1, y, 66, 12, pick(['#d98c57', '#df935b', '#e59a65', '#d98d5f']))
      r(x + 2, y, 64, 1, '#ffbd7688')
      for (let k = 0; k < 7; k++)
        r(x + 3 + rnd() * 49, y + 2 + rnd() * 8, 2 + rnd() * 12, 1, k % 2 ? '#ffcd7f50' : '#98422d28')
      for (let w of [3, 64]) for (let z of [3, 9]) px(x + w, y + z, '#9f4a39a0')
    }
  }
  grad(0, 110, W, 22, '#411422b0', '#41142200')
  grad(0, 181, W, 23, '#73302b00', '#73302b66')
  for (let x of spots) {
    box(x - 30, 110, 60, 12, '#58182f66', 3)
    box(x - 29, 110, 58, 10, '#9e3441', 2)
    r(x - 26, 117, 52, 1, '#f58e59')
    for (let i = -23; i < 25; i += 6) r(x + i, 113, 3, 2, '#e3674b')
  }
  for (let x of [0, 374]) {
    r(x, 114, 42, 93, dark)
    for (let y = 112; y < 200; y += 15) plank(x, y, 42, 16, wood)
    checker(x + 4, 118, 34, 75)
    plank(x, 196, 42, 8, oak)
  }
  jars(20, 139)
  bowl(393, 141)
  for (let i = 0; i < 2; i++) bottle(12 + i * 16, 163, 3 - i, 15 + i * 3)
  bowl(19, 192)
  box(378, 150, 34, 42, ink, 3)
  box(380, 152, 30, 38, '#806162', 2)
  box(382, 154, 26, 34, '#503034')
  for (let x of [388, 401])
    for (let y of [160, 172, 184]) {
      oval(x, y, 5, 5, wood)
      oval(x, y - 1, 5, 4, honey)
      for (let [dx, dy] of [
        [-2, -2],
        [2, -3],
        [0, 1],
      ])
        r(x + dx, y + dy, 2, 1, wood)
    }
  for (let x of [23, 395]) holly(x, 197)
  for (let j = 0; j < 3; j++) plank(-2, 204 + j * 15, W + 4, 16, j % 2 ? wood : oak)
  for (let x of [0, 371]) checker(x, 209, 45, 33)
  basket(22, 241)
  bottle(387, 241, 0, 22, 16)
  bottle(404, 239, 2, 18)
  for (let x of [150, 266]) {
    checker(x - 12, 210, 25, 30)
    cup(x, 227, leaf)
    holly(x, 234)
  }
  return c
}
const enamel = [
  ['#812237', '#c2363f', '#f35548', '#ff9172'],
  ['#16404a', '#187167', '#32a885', '#73d7a0'],
  ['#363262', '#5452a2', '#8581db', '#c0abff'],
]
function kitchen() {
  const img = surface()
  racks.forEach((x, i) => {
    const [shade, base, light, high] = enamel[i]
    oval(x, 241, 47, 5, '#46142599')
    for (let a of [-1, 1]) box(x + 31 * a - 6, 236, 12, 9, ink, 2)
    box(x - 46, 202, 92, 40, ink, 5)
    box(x - 44, 204, 88, 36, shade, 4)
    box(x - 42, 205, 84, 32, base, 4)
    r(x - 42, 208, 3, 24, light)
    box(x - 47, 200, 94, 9, ink, 3)
    box(x - 45, 202, 90, 5, light, 2)
    r(x - 41, 202, 82, 2, high)
    box(x - 32, 206, 64, 32, ink, 5)
    box(x - 30, 208, 60, 28, oak, 4)
    box(x - 29, 209, 58, 26, dark, 4)
    grad(x - 26, 210, 52, 23, '#782834', '#f47b2f', '#ffc94f')
    for (let a of [-1, 1]) {
      const b = x + a * 37
      for (let y of [212, 232]) {
        box(b - 3, y - 3, 7, 7, ink)
        box(b - 2, y - 2, 5, 5, topaz)
        r(b - 2, y - 2, 3, 2, butter)
      }
      for (let j = 0; j < 3; j++) r(b - 2, 218 + 4 * j, 6, 2, ink)
    }
    box(x - 24, 203, 49, 6, ink, 2)
    r(x - 22, 204, 45, 3, topaz)
    r(x - 21, 204, 43, 1, butter)
    r(x - 25, 232, 50, 2, wood)
    oval(x, 231, 19, 3, plum)
    oval(x, 230, 18, 3, milk)
    oval(x, 230, 13, 2, '#eaae62')
  })
  return img
}
