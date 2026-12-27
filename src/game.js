const $ = (id) => document.getElementById(id)
const spots = [104, 208, 312],
  racks = [92, 208, 324],
  frames = {}
const guests = ['biscuit', 'mochi', 'pickles', 'beans', 'waffles', 'void', 'reginald', 'nugget']
const levels = [
  { target: 12, seconds: 0 },
  { target: 15, seconds: 35 },
]
const keys = new Set(),
  taps = new Set()
const directions = {
  KeyW: [0, -1],
  ArrowUp: [0, -1],
  KeyA: [-1, 0],
  ArrowLeft: [-1, 0],
  KeyS: [0, 1],
  ArrowDown: [0, 1],
  KeyD: [1, 0],
  ArrowRight: [1, 0],
}
let interior,
  front,
  display,
  pastries,
  flakes,
  baker,
  orders,
  refills,
  bag,
  yarn,
  goal,
  drag,
  mode = 'ready',
  prevMode = 'ready',
  clock = 0,
  timer = 0,
  variant = 0,
  score = 0,
  served = 0,
  pairs = 0,
  catches = 0,
  jam,
  sticky,
  mishaps,
  tipCut,
  royalVisits,
  royalTrays,
  dashClears,
  labels,
  prints,
  tier = 0,
  speech = 0,
  finished = false,
  sparks = [],
  fly = [],
  puffs = [],
  high = [0, 0],
  sound,
  source,
  musicGain,
  starting = false,
  fxEnabled = true,
  volume = 45,
  muted = false
// The shared scoreboards. Offline, a shift waits on this device and the game carries on as usual.
const scores = ShwimpScores.create({ game: 'shwimps-midnight-bakery' })
let run
const audioKey = 'midnightBakeryAudio',
  highKey = 'trayDashJamBest'
try {
  const cfg = JSON.parse(localStorage.getItem(audioKey))
  if (cfg && Number.isFinite(cfg.volume)) {
    volume = max(0, min(100, cfg.volume))
    fxEnabled = cfg.fxEnabled
    muted = cfg.muted
  }
  const best = JSON.parse(localStorage.getItem(highKey))
  if (Array.isArray(best)) high = high.map((n, i) => (Number.isSafeInteger(best[i]) ? best[i] : 0))
} catch {}
function saveSettings() {
  try {
    localStorage.setItem(audioKey, JSON.stringify({ volume, fxEnabled, muted }))
  } catch {}
}
function mix() {
  if (!musicGain) return
  const live = !muted && !document.hidden && mode !== 'paused'
  const now = sound.currentTime
  musicGain.gain.cancelScheduledValues(now)
  musicGain.gain.setTargetAtTime(live ? volume * (mode === 'end' ? 0.0028 : 0.0057) : 0, now, 0.06)
}
function audioStart() {
  if (muted) return
  try {
    sound ??= new AudioContext()
    if (sound.state !== 'running') sound.resume()
    if (source || starting || !volume) return
    starting = true
    const b = Uint8Array.from(atob(track.split(',')[1]), (k) => k.charCodeAt(0))
    sound
      .decodeAudioData(b.buffer)
      .then((buf) => {
        source = sound.createBufferSource()
        source.buffer = buf
        source.loop = true
        musicGain = sound.createGain()
        musicGain.gain.value = 0
        source.connect(musicGain).connect(sound.destination)
        mix()
        source.start()
      })
      .catch(() => (starting = false))
  } catch {}
}
function ding(f1, f2, len = 0.2, delay = 0, level = 0.064, type = 'sine') {
  if (!sound || muted || !fxEnabled) return
  const osc = sound.createOscillator(),
    amp = sound.createGain(),
    a = sound.currentTime + delay
  osc.type = type
  osc.frequency.setValueAtTime(f1, a)
  osc.frequency.exponentialRampToValueAtTime(f2, a + len)
  amp.gain.setValueAtTime(0.0001, a)
  amp.gain.exponentialRampToValueAtTime(level, a + 0.009)
  amp.gain.exponentialRampToValueAtTime(0.0001, a + len)
  osc.connect(amp).connect(sound.destination)
  osc.start(a)
  osc.stop(a + len + 0.01)
}
function setAudio() {
  $('volume').value = volume
  $('percent').textContent = volume + '%'
  $('effects').firstElementChild.textContent = fxEnabled ? 'Effects on' : 'Effects off'
  $('sound').title = muted ? 'Sound muted · M to unmute' : 'Audio settings · M to mute'
  saveSettings()
  audioStart()
  mix()
  icons()
}
function fit() {
  const d = devicePixelRatio || 1,
    w = innerWidth,
    h = innerHeight,
    limit = min(w / 426, h / (H + 24))
  let scale = floor(limit * d) / d
  if (scale < 1) scale = limit
  const root = document.querySelector('main')
  const u = max(0.625 * scale, min(1.08 * scale, (h - 10 - H * scale) / 55))
  const trim = max(0, Math.ceil((H * scale + 55 * u + 6 - h) * d) / d)
  root.style.width = scale * W + 'px'
  root.style.setProperty('--s', scale + 'px')
  root.style.setProperty('--u', u + 'px')
  $('frame').style.height = scale * H - trim + 'px'
  $('board').style.height = scale * H + 'px'
  $('board').style.top = -round(trim * d * 0.53) / d + 'px'
}
function target(id, w, h) {
  let e = $(id)
  if (e.tagName === 'BUTTON') e = e.firstElementChild
  e.width = w
  e.height = h
  g = e.getContext('2d')
  g.imageSmoothingEnabled = false
}
function icons() {
  const old = g
  target('pause', 13, 13)
  if (mode === 'paused') {
    for (let i = 0; i < 9; i++) r(3 + i, 1 + floor(0.6 * i), 1, 11 - 2 * floor(0.6 * i), milk)
  } else {
    r(2, 1, 3, 11, milk)
    r(8, 1, 3, 11, milk)
  }
  $('pause').title = mode === 'paused' ? 'Resume (P)' : 'Pause and help (P)'
  $('pause').setAttribute('aria-label', $('pause').title)
  target('sound', 14, 13)
  for (let i = 0; i < 5; i++) r(2 + i, 5 - i, 1, 3 + i * 2, milk)
  r(0, 4, 4, 5, milk)
  if (muted || (!fxEnabled && !volume)) {
    line(8, 4, 12, 8, rose)
    line(8, 8, 12, 4, rose)
  } else {
    r(8, 4, 1, 5, milk)
    r(11, 4, 1, 5, milk)
    for (let j of [3, 9]) px(10, j, milk)
  }
  g = old
}
function hudArt() {
  target('bakercat', 51, 47)
  cat('shwimp', 'sit', 25, 46)
  chef(25, 24)
  r(18, 39, 15, 3, berry)
  r(24, 41, 4, 4, honey)
  spark(4, 22, honey)
  spark(46, 10, milk, 3)
  target('CEO', 26, 23)
  cat('catherine', 'sit', 13, 22, 1)
  target('treat', 23, 23)
  blit(pastries[1][1], 0, 0)
  target('coin', 15, 15)
  oval(7, 8, 6, 6, '#cb5d23')
  oval(7, 7, 6, 6, honey)
  oval(7, 7, 4, 4, '#c86325')
  oval(7, 8, 4, 3, '#f6982d')
  r(6, 4, 2, 6, butter)
  r(3, 3, 4, 1, milk)
  px(2, 4, milk)
  target('moon', 15, 15)
  oval(6, 8, 6, 6, honey)
  oval(6, 7, 5, 6, milk)
  oval(9, 5, 5, 5, '#5c2834')
  spark(11, 4, honey)
}
function say(message, seconds = 3) {
  $('say').textContent = message
  speech = seconds
}
function pop(x, y, col, n = 11) {
  for (let i = 0; i < n; i++) {
    let angle = Math.random() * 6.28,
      force = 23 + Math.random() * 57
    sparks.push({
      x,
      y,
      dx: cos(angle) * force,
      dy: sin(angle) * force - 35,
      life: 0.3 + Math.random() * 0.45,
      c: pick([col, col, milk]),
    })
  }
}
function smoke(x, y) {
  puffs.push({
    x: x + round(Math.random() * 10 - 5),
    y,
    dx: Math.random() * 13 - 6,
    dy: -18 - Math.random() * 21,
    life: 0.45 + Math.random() * 0.3,
  })
}
const clamp = (v, a, b) => max(a, min(b, v))
const open = (o) => o && o.delay === 0
const ticket = (o) => (o.extra == null ? [o.recipe] : [o.recipe, o.extra])
const matches = (o) => ticket(o).some((k) => baker.tray.includes(k))
function wanted(kind) {
  return (
    orders.filter((o) => open(o) && ticket(o).includes(kind)).length >
    baker.tray.filter((n) => n === kind).length
  )
}
function readouts() {
  const t = variant ? Math.ceil(timer) : floor(timer)
  const time = floor(t / 60) + ':' + String(t % 60).padStart(2, '0')
  if ($('clock').textContent !== time) $('clock').textContent = time
  $('clock').classList.toggle('low', variant && t < 10)
  const coins = String(score).padStart(3, '0'),
    progress = served + ' / ' + levels[variant].target
  if ($('score').textContent !== coins) $('score').textContent = coins
  if ($('count').textContent !== progress) $('count').textContent = progress
}
function customer(slot, recipe, arrive = 0) {
  const away = (n) => !orders.some((o) => o?.guest === n)
  if (!bag.some(away)) bag = guests.slice()
  const options = bag.filter(away)
  const guest = options[floor(Math.random() * options.length)]
  bag.splice(bag.indexOf(guest), 1)
  return { slot, recipe, guest, delay: 0, arrive }
}
function reset(level = 0) {
  variant = level
  mode = 'ready'
  timer = levels[level].seconds
  served = score = pairs = catches = 0
  sticky = mishaps = tipCut = royalVisits = royalTrays = dashClears = 0
  jam = null
  labels = []
  prints = []
  baker = {
    x: 208,
    y: 161,
    walk: 0,
    face: 'd',
    right: false,
    tray: [],
    second: false,
    boost: 0,
    cool: 0,
    jump: 0,
  }
  refills = [0, 0, 0]
  goal = drag = yarn = null
  keys.clear()
  taps.clear()
  sparks = []
  fly = []
  puffs = []
  orders = []
  bag = []
  const menu = [
    [2, 0, 1],
    [1, 2, 0],
    [2, 1, 0],
    [1, 0, 2],
  ][floor(Math.random() * 4)]
  menu.forEach((recipe, i) => orders.push(customer(i, recipe)))
  $('panel').hidden = true
  $('pause').disabled = false
  $('dash').disabled = false
  $('dash').classList.remove('cool')
  $('soundBox').hidden = true
  $('sound').setAttribute('aria-expanded', false)
  $('clock').parentElement.title = variant ? 'Time left' : 'Elapsed time • No time limit'
  say(
    level ? 'Serve 15 in 35 seconds. Move to start!' : 'Walk down to a treat, then up to its cat!',
    Infinity
  )
  readouts()
  icons()
  mix()
}
function begin() {
  if (mode === 'ready') {
    mode = 'play'
    run = scores.start()
    say(
      variant ? 'Grab two treats per trip for extra tips!' : 'Walk down to a treat, then up to its cat!',
      4
    )
  }
  audioStart()
}
function dash() {
  if (!['play', 'ready'].includes(mode) || baker.cool > 0) return
  begin()
  baker.cool = 0.72
  baker.boost = 0.16
  $('dash').classList.add('cool')
  ding(255, 68, 0.18, 0, 0.045, 'triangle')
  pop(baker.x, baker.y - 4, milk, 6)
}
function collect(i) {
  const b = baker
  if (b.tray.length === 2 || refills[i] > 0 || !wanted(i)) return
  b.tray.push(i)
  b.jump = 0.18
  b.second = false
  refills[i] = 1.15
  ding(400 + 80 * i, 890 + 80 * i, 0.16)
  pop(racks[i], 205, honey)
  const royal = orders.find((o) => open(o) && o.extra != null && matches(o))
  if (royal && ticket(royal).every((k) => b.tray.includes(k))) {
    say('Both for me! Follow the little crown.', 2.5)
    return
  }
  if (royal && b.tray.length === 1) {
    say('Grab my other treat for a royal tray!', 2.5)
    return
  }
  say(
    b.tray.length === 2
      ? 'Full tray! Serve both for a double tip.'
      : served
      ? 'Find the green order or grab a second treat!'
      : 'Bring it to the cat with the green bubble!',
    2.5
  )
}
function notice(x, y, text, color = butter) {
  labels.push({ x, y, text, color, t: 0 })
}
function newJam() {
  // A single, stationary spill. Both lanes around it stay open.
  const options = racks.filter((x, k) => wanted(k))
  const next = options.sort((a, b) => abs(a - baker.x) - abs(b - baker.x))[0] ?? baker.x
  jam = { x: round((baker.x + next) / 2), y: 162 }
  say('Jam spill! Go around or dash through it.', 3)
}
function crossJam(x, y, burst) {
  if (!jam) return
  // Sweep the paw position over the frame so a quick dash still registers.
  const a = baker.x - x,
    b = baker.y - y
  const t = clamp(((jam.x - x) * a + (jam.y - y) * b) / (a * a + b * b || 1), 0, 1)
  if (((x + a * t - jam.x) / 21) ** 2 + ((y + b * t - jam.y) / 10) ** 2 > 1) return
  const j = jam
  jam = null
  if (burst > 0) {
    dashClears++
    score += 25
    notice(j.x, j.y, 'Dash +25')
    pop(j.x, j.y, honey)
    ding(670, 1380, 0.19)
    say('Nice jump! The floor is almost clean.', 1.6)
  } else {
    mishaps++
    const loss = min(score, 20)
    score -= loss
    sticky = 0.95
    notice(j.x, j.y, 'Jam -' + loss, '#ff988d')
    pop(j.x, j.y, berry)
    ding(250, 80, 0.32, 0, 0.07, 'triangle')
    say('Sticky paws! Dash to shake it off.', 2)
  }
}
function wrongOrder(o, dt) {
  // Only count a deliberate stop. Ignore passers-by and newly seated cats.
  if (baker.walking || goal || !baker.tray.length || o.arrive > 0) {
    o.wait = 0
    return
  }
  o.wait = (o.wait || 0) + dt
  if (o.wait < 0.38 || tipCut || o.ignore) return
  o.ignore = true
  o.blush = 0.8
  tipCut = 25
  mishaps++
  ding(390, 195, 0.2)
  ding(310, 132, 0.17, 0.13)
  notice(spots[o.slot] - 23, 64, 'Tip -25', '#ff998e')
  say('Wrong cat! Next tip is 25 coins smaller.', 2.5)
}
function serve(o) {
  const b = baker
  const items = ticket(o),
    take = items.filter((k) => b.tray.includes(k))
  const full = take.length === 2
  const pair = full || b.second
  const points = (full ? 400 : pair ? 200 : 100) - tipCut
  tipCut = 0
  if (full) royalTrays++
  if (pair) pairs++
  const completed = items.length === take.length
  if (completed) o.delay = 1.18
  else {
    o.recipe = items.find((k) => !take.includes(k))
    o.extra = null
    o.ignore = true
  }
  b.cool = 0
  $('dash').classList.remove('cool')
  for (const [n, kind] of take.entries()) {
    const i = b.tray.indexOf(kind)
    fly.push({
      x: spots[o.slot] + (full ? (n ? 10 : -10) : 0),
      fromX: b.x + (i === 0 ? 1 : -1) * (b.face === 's' ? 37 : 29),
      fromY: b.y - 17,
      kind,
      time: 0,
      points: n ? 0 : points,
      nice: pair,
    })
  }
  for (const kind of take) b.tray.splice(b.tray.indexOf(kind), 1)
  b.second = b.tray.length > 0
  const before = served
  served += take.length
  score += points
  ding(610, 1010, 0.19)
  ding(810, 1530, 0.22, 0.085)
  if (pair) ding(986, 1930, 0.22, 0.165)
  if (full) ding(1360, 2200, 0.35, 0.25)
  if (served === levels[variant].target) {
    endShift(true)
    return
  }
  // Check both milestones when two treats leave the tray together.
  let event = false
  for (let n = before + 1; n <= served; n++) {
    if (n % 4 === 1) {
      newJam()
      event = true
    }
    if (n % 4 === 2) {
      const dir = b.x > 208 ? 1 : -1
      yarn = { x: dir === 1 ? 47 : 369, y: 159, dir, life: 0 }
      say('Catch the golden yarn for 150 coins!', 3)
      event = true
    }
  }
  if (full) say('A royal tray! One of those is for you.', 2.5)
  else if (!completed) say('One more for me, please. For research.', 2.5)
  else if (!event) {
    if (b.second) say('One left on the tray. Go get that double tip!')
    else if (pair) say('Double tip! I see why you wanted two paws.')
    else say(served % 2 ? 'Keep the tips, little sister.' : 'No, we cannot franchise the moon.', 1.6)
  }
}
function move(dt) {
  const b = baker
  b.jump = max(0, b.jump - dt)
  b.cool = max(0, b.cool - dt)
  if (!b.cool) $('dash').classList.remove('cool')
  let dx = 0,
    dy = 0
  for (let code of taps.size ? new Set([...keys, ...taps]) : keys) {
    dx += directions[code][0]
    dy += directions[code][1]
  }
  taps.clear()
  if (goal) {
    dx = goal.x - b.x
    dy = goal.y - b.y
    if (!dx && !dy) {
      goal = null
      b.boost = 0
    }
  }
  const length = Math.hypot(dx, dy)
  const burst = min(dt, b.boost)
  b.boost -= burst
  // A dash can curve mid-stride. Without input it follows the last facing direction.
  if (!length && burst > 0) {
    dx = b.face === 's' ? (b.right ? 1 : -1) : 0
    dy = b.face === 's' ? 0 : b.face === 'd' ? 1 : -1
  }
  const pickup = goal?.pick
  if (burst) sticky = 0
  const distance = 142 * dt * (sticky > 0 ? 0.55 : 1) + burst * 248
  const step = goal ? min(length, distance) : distance
  let x = b.x,
    y = b.y
  if (dx || dy) {
    b.x = clamp(x + (step * dx) / (length || 1), 60, 356)
    b.y = clamp(y + (step * dy) / (length || 1), 126, 198)
    b.face = abs(dy) > abs(dx) ? (dy > 0 ? 'd' : 'u') : 's'
    b.right = dx > 0
    if (goal && length <= distance) {
      goal = null
      b.boost = 0
    }
  }
  b.walking = b.x !== x || b.y !== y
  if (b.walking) {
    b.walk += Math.hypot(x - b.x, y - b.y) / 10
    if (burst || Math.random() < dt * 5) smoke(x, y)
  }
  crossJam(x, y, burst)
  if (sticky > 0 && b.walking && (!prints.length || prints.at(-1).life < 0.61)) {
    prints.push({ x, y, life: 0.7 })
  }
  if (b.y >= 185)
    racks.forEach((x, i) => {
      if (abs(b.x - x) <= 32 && (pickup == null || pickup === i)) collect(i)
    })
  for (const o of orders) {
    if (!open(o)) continue
    const near = b.y <= 139 && abs(b.x - spots[o.slot]) <= 32
    if (!near) {
      o.wait = 0
      o.ignore = false
      continue
    }
    if (pickup === -1 && goal && goal.x !== spots[o.slot]) continue
    if (matches(o)) serve(o)
    else wrongOrder(o, dt)
  }
}
function advance(dt) {
  timer += variant ? -dt : dt
  if (variant && timer <= 0) {
    endShift(false)
    return
  }
  if ((speech -= dt) <= 0) {
    say(
      baker.tray.length
        ? 'Match your tray to the green bubbles.'
        : variant
        ? 'Time’s ticking! Each delivery refills Dash.'
        : 'No rush. Grab two treats for a double tip.',
      Infinity
    )
  }
  sticky = max(0, sticky - dt)
  refills = refills.map((t) => max(0, t - dt))
  for (const [i, o] of orders.entries()) {
    if (!o) continue
    if (o.blush) o.blush = max(0, o.blush - dt)
    o.arrive = max(0, o.arrive - dt)
    if (o.delay > 0 && (o.delay -= dt) <= 0) {
      // Don't seat more guests than there are orders left.
      orders[i] = null
      const active = orders.filter(open).flatMap(ticket)
      const room = levels[variant].target - served - active.length
      if (room > 0) {
        const choose = (skip) => {
          const options = [0, 1, 2].filter((k) => k !== skip && active.filter((v) => v === k).length < 2)
          const fresh = options.filter((k) => !active.includes(k))
          const pool = fresh.length && Math.random() < 0.65 ? fresh : options
          return pool[floor(Math.random() * pool.length)]
        }
        const recipe = choose(o.recipe)
        const royal =
          room >= 2 &&
          served >= 3 + royalVisits * 4 &&
          !orders.some((c) => c?.guest === 'catherine') &&
          o.guest !== 'catherine'
        if (royal) {
          royalVisits++
          orders[i] = { guest: 'catherine', recipe, extra: choose(recipe), slot: i, arrive: 0.26, delay: 0 }
          say('Bring me both treats together for +100!', 3)
          ding(910, 1210, 0.23)
        } else orders[i] = customer(i, recipe, 0.26)
        orders[i].ignore = baker.y <= 139 && abs(baker.x - spots[i]) <= 32
      }
    }
  }
  move(dt)
  if (yarn && mode === 'play') {
    const a = yarn
    a.life += dt
    a.x += dt * a.dir * 84
    a.y = 161 + sin(a.life * 4) * 11
    if (Math.hypot(a.x - baker.x, a.y - baker.y) < 23) {
      score += 150
      catches++
      pop(a.x, a.y - 7, honey, 19)
      ding(820, 1800, 0.26)
      say('Yarn bonus! +150 coins. Don’t eat it.', 1.8)
      yarn = null
    } else if (a.x < 42 || a.x > 374) yarn = null
  }
  readouts()
}
function showPanel(title, body, primary, secondary) {
  $('soundBox').hidden = true
  $('sound').setAttribute('aria-expanded', false)
  const old = g
  target('friends', 176, 25)
  if (mode === 'paused') {
    cat('shwimp', 'sit', 76, 23, 1)
    cat('catherine', 'sit', 100, 23, 1)
  } else guests.forEach((name, i) => cat(name, finished ? 'purr' : 'sit', 11 + i * 22, 23, 1))
  g = old
  $('headline').textContent = title
  $('summary').innerHTML = body
  $('again').firstElementChild.textContent = primary
  $('other').firstElementChild.textContent = secondary
  $('panel').classList.remove('later')
  $('panel').classList.toggle('won', mode === 'end' && finished)
  $('panel').hidden = false
  document.querySelector('.paper').scrollTop = 0
  $('dash').disabled = true
  keys.clear()
  taps.clear()
  goal = drag = null
  $('again').focus({ preventScroll: true })
}
function endShift(won) {
  mode = 'closing'
  finished = won
  tier = 1.1
  mix()
  $('pause').disabled = true
  if (won) {
    score += bonus()
    say(
      variant ? 'I’m giving you a raise. One bear bun.' : 'I saved the warmest one for you, Shwimp.',
      Infinity
    )
    for (let i = 0; i < 6; i++) {
      pop(52 + 61 * i, 90 + 24 * sin(i), pick(lightColors), 19)
      ding(810 + i * 76, 1270 + i * 96, 0.23, i * 0.08, 0.043)
    }
    const board = variant ? 'rush' : 'cozy'
    run.finish({ [board]: score })
    // Laid out now but not seen until the cheering is over, so the scores are in by then.
    document.querySelector('score-board').setAttribute('board', board)
    $('panel').classList.add('won', 'later')
    $('panel').hidden = false
  } else {
    timer = 0
    say('The bakery opens again tomorrow, little sister.', Infinity)
    ding(430, 145, 0.6)
  }
  readouts()
}
function bonus() {
  return variant ? Math.ceil(timer) * 10 : max(0, 60 - floor(timer)) * 5
}
function finishPanel() {
  mode = 'end'
  mix()
  const record = finished && score > high[variant]
  if (record) {
    high[variant] = score
    try {
      localStorage.setItem(highKey, JSON.stringify(high))
    } catch {}
  }
  const stats =
    '<p><strong>' +
    served +
    ' / ' +
    levels[variant].target +
    '</strong> served · Double tips × ' +
    pairs +
    ' · Yarn × ' +
    catches +
    '</p><p>Royal trays × ' +
    royalTrays +
    ' · Jam jumps × ' +
    dashClears +
    ' · ' +
    (mishaps ? 'Oops × ' + mishaps : 'Spotless!') +
    '</p>' +
    '<p><strong>' +
    score +
    ' coins</strong> ' +
    (finished
      ? ' · Speed bonus +' + bonus() + ' · ' + (record ? 'New best!' : 'Best ' + high[variant])
      : ' · Try dashing with Space!') +
    '</p>' +
    (variant ? '' : '<p>Want a challenge? Serve 15 in 35 seconds.</p>')
  showPanel(
    finished ? 'Bakery sold out!' : 'Midnight!',
    stats,
    'Play again',
    variant ? 'Cozy shift' : 'Late rush'
  )
}
function pause() {
  if (mode === 'paused') {
    mode = prevMode
    $('panel').hidden = true
    $('dash').disabled = false
  } else if (mode === 'ready' || mode === 'play') {
    prevMode = mode
    mode = 'paused'
    showPanel(
      'Tray Dash',
      '<p>' +
        (variant
          ? 'Serve <strong>15 treats in 35 seconds.</strong>'
          : 'Serve <strong>12 treats</strong> at your own pace.') +
        ' Move with WASD, arrows or taps. Dash with <strong>Space</strong>.</p><p>Take treats from glowing ovens to green orders. Carry two for a double tip. Serve both of <strong>Catherine’s</strong> treats together for +100.</p><p>Dash through jam for +25 or get sticky and lose 20. Stop at a wrong cat and lose 25 from your next tip.</p>',
      'Resume',
      'Restart'
    )
  } else return
  icons()
  mix()
}
function aim(e) {
  const rect = $('board').getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * W,
    y = ((e.clientY - rect.top) / rect.height) * H
  goal = { x: clamp(x, 60, 356), y: clamp(y, 126, 198) }
  const line = y < 113 ? spots : y >= 198 ? racks : null
  if (line) {
    const target = line.find((v) => abs(v - x) < 51)
    if (target) {
      goal.x = target
      goal.pick = line === racks ? racks.indexOf(target) : -1
    }
  }
}
function bind() {
  const board = $('board')
  board.onpointerdown = (e) => {
    if (!['play', 'ready'].includes(mode) || e.button !== 0) return
    begin()
    drag = e.pointerId
    board.setPointerCapture(drag)
    keys.clear()
    taps.clear()
    aim(e)
    const b = baker
    if (goal.pick >= 0 && b.tray.length < 2 && !wanted(goal.pick))
      say(
        b.tray.length
          ? 'Try a glowing oven or a green bubble!'
          : 'No orders for that one. Try a glowing oven.',
        2
      )
    if (goal.pick === -1) {
      const guest = orders[spots.indexOf(goal.x)]
      if (open(guest) && !matches(guest)) {
        say(
          b.tray.length
            ? 'Check the green bubbles for a match.'
            : 'Grab a treat from a glowing oven first!',
          2
        )
      }
    }
  }
  board.onpointermove = (e) => {
    if (e.pointerId === drag) aim(e)
  }
  board.onlostpointercapture = () => {
    drag = null
  }
  $('dash').onclick = dash
  document.addEventListener('keyup', (e) => keys.delete(e.code))
  $('pause').onclick = pause
  $('again').onclick = () => (mode === 'paused' ? pause() : reset(variant))
  $('other').onclick = () => reset(mode === 'paused' ? variant : 1 - variant)
  function audioBox(open) {
    $('soundBox').hidden = !open
    $('sound').setAttribute('aria-expanded', String(open))
    if (open) {
      if (muted) {
        muted = false
        setAudio()
      }
      $('volume').focus({ preventScroll: true })
    }
  }
  $('sound').onclick = () => audioBox($('soundBox').hidden)
  $('volume').oninput = (e) => {
    volume = e.target.valueAsNumber
    muted = false
    setAudio()
  }
  $('effects').onclick = () => {
    fxEnabled = !fxEnabled
    setAudio()
    ding(500, 870)
  }
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!$('soundWrap').contains(e.target)) audioBox(false)
    },
    true
  )
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.repeat) {
      if (e.code === 'Space') e.preventDefault()
      return
    }
    const k = e.code
    if (k === 'Escape' && !$('soundBox').hidden) {
      audioBox(false)
      return
    }
    if (k === 'KeyM') {
      muted = !muted
      setAudio()
      return
    }
    if (k === 'Escape' || k === 'KeyP') {
      pause()
      return
    }
    if (k === 'KeyR' && ['end', 'paused'].includes(mode)) {
      reset(variant)
      return
    }
    // Choosing a name or a scoreboard leaves nothing focused. Enter still means another shift.
    if (k === 'Enter' && mode === 'end' && document.activeElement === document.body) {
      reset(variant)
      return
    }
    if (!['play', 'ready'].includes(mode)) return
    if (e.target.matches('input[type="range"]') && k.startsWith('Arrow')) return
    if (directions[k] || ['Space', 'ShiftLeft', 'ShiftRight'].includes(k)) {
      e.preventDefault()
      audioBox(false)
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
      if (directions[k]) {
        keys.add(k)
        taps.add(k)
        goal = null
        drag = null
        begin()
      } else dash()
    }
  })
  window.addEventListener('resize', fit)
  window.addEventListener('blur', () => {
    if (mode === 'play') pause()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && mode === 'play') pause()
    mix()
  })
}
function order(o) {
  const x = spots[o.slot],
    done = o.delay > 0,
    match = !done && matches(o),
    m = done ? 1.18 - o.delay : 0
  let lift = done && m > 0.3 ? round(max(0, sin((m - 0.3) * 7)) * 7) : 0
  g.save()
  g.globalAlpha = done ? min(1, o.delay * 5) : min(1, 1 - o.arrive * 3)
  const y = 87 - lift + round(9 * o.arrive)
  cat(o.guest, (clock + o.slot * 1.6) % 5 < 0.18 || (done && m > 0.3) ? 'purr' : 'sit', x, y)
  if (done) {
    if (m > 0.3) {
      heart(x + 19, 44 + round(sin(clock * 4) * 2), rose)
      centered(pastries[o.recipe][1], x, 90)
    }
  } else {
    const wide = o.extra != null,
      royal = o.guest === 'catherine'
    const cx = x + (wide ? 16 : 21) + (o.blush ? round(2 * sin(clock * 40)) : 0)
    const cy = 39 + round(sin(clock * 3 + o.slot * 1.6))
    const w = wide ? 31 : 16
    const edge = o.blush ? '#ff765b' : match ? '#61ffae' : honey
    const fill = o.blush ? '#ffbe9a' : match ? '#b2ffca' : milk
    for (let j = 0; j < 7; j++) r(cx - 12 - j, cy + 10 + j, 8 - j, 2, ink)
    if (match || royal || o.blush) {
      halo(cx, cy, 30, edge, 0.55)
      box(cx - w - 2, cy - 17, w * 2 + 5, 33, edge, 6)
      spark(cx + w + 2, cy - 10, milk, 3)
      spark(cx - w - 1, cy + 6, butter, 2)
    }
    box(cx - w, cy - 15, 2 * w + 1, 29, ink, 5)
    box(cx - w + 2, cy - 13, 2 * w - 3, 25, '#f1b072', 4)
    box(cx - w + 2, cy - 13, 2 * w - 3, 23, fill, 4)
    for (let j = 0; j < 6; j++) r(cx - 12 - j, cy + 9 + j, 6 - j, 1, fill)
    if (wide) {
      for (const [n, kind] of ticket(o).entries()) {
        const at = cx + (n ? 15 : -15)
        box(at - 11, cy - 12, 23, 22, baker.tray.includes(kind) ? '#69e597' : milk, 3)
        centered(pastries[kind][1], at, cy - 1)
      }
      r(cx - 3, cy - 1, 7, 2, plum)
      r(cx, cy - 4, 2, 8, plum)
    } else centered(pastries[o.recipe][1], cx, cy - 1)
    if (royal) {
      const a = x - 29,
        h = cy + 1
      box(a - 9, h - 2, 19, 8, ink, 1)
      for (let k of [-6, 0, 6]) {
        const v = k ? 6 : 9
        r(a + k - 2, h - v, 5, v + 3, ink)
        r(a + k - 1, h - v + 1, 3, v + 1, honey)
        px(a + k, h - v + 1, milk)
      }
      r(a - 7, h, 15, 4, honey)
      r(a - 7, h + 3, 15, 1, topaz)
      r(a - 1, h, 3, 3, berry)
      spark(a - 7, h - 5, butter, 2)
    }
  }
  g.restore()
}
function drawBaker() {
  const b = baker,
    x = round(b.x),
    feet = round(b.y)
  const frame = b.walking ? [0, 1, 0, 2][floor(b.walk) % 4] : 0
  const y = feet - round(4 * sin((PI * b.jump) / 0.18)) - (frame ? 1 : 0)
  const side = b.face === 's',
    dir = b.right ? 1 : -1
  oval(x, feet, 22, 5, '#6d2e3877')
  if (sticky) oval(x, feet, 15, 3, '#c12b45')
  if (b.boost) halo(x, y - 14, 29, butter, 0.65)
  cat('shwimp', mode === 'ready' && clock % 5 > 4.8 ? 'purr' : b.face + frame, x, y, 2, side && b.right)
  if (b.face === 'd') {
    box(x - 8, y - 9, 16, 8, '#983239')
    r(x - 7, y - 8, 14, 6, milk)
    r(x - 8, y - 10, 16, 2, rose)
    r(x - 3, y - 7, 6, 4, topaz)
    r(x - 2, y - 5, 4, 2, honey)
  }
  chef(x + (side ? 10 * dir : 0), y - 28)
  b.tray.forEach((kind, i) => {
    const cx = x + (i === 0 ? 1 : -1) * (side ? 37 : 29),
      cy = y - 6
    oval(cx, cy, 15, 4, ink)
    oval(cx, cy - 1, 14, 3, honey)
    oval(cx, cy - 2, 13, 2, milk)
    centered(pastries[kind][1], cx, cy - 11)
    spark(cx + 11, cy - 16, butter, 2)
  })
}
function ovens() {
  racks.forEach((x, i) => {
    const ready = refills[i] <= 0 && wanted(i) && baker.tray.length < 2
    if (ready) {
      halo(x, 220, 26, '#ffe385', 0.7)
      for (let k of [-1, 1])
        spark(x + 18 * k, 220 + 4 * sin(clock * 5 + k), milk, 2 + round(sin(clock * 6 + k)))
    }
    centered(pastries[i][1], x, 221 + (ready ? round(sin(clock * 4 + i)) : 0))
    if (!ready) box(x - 29, 209, 58, 26, '#280f2488', 4)
    if (refills[i] > 0 && wanted(i)) {
      r(x - 17, 233, 34, 2, ink)
      r(x - 17, 233, 34 * (1 - refills[i] / 1.15), 2, honey)
    }
    if (ready && mode === 'ready') {
      const y = 190 + round(2 * sin(clock * 4))
      for (let j = 0; j < 5; j++) {
        r(x - 7 + j, y + j, 15 - 2 * j, 3, ink)
        r(x - 5 + j, y + j, 11 - 2 * j, 2, honey)
      }
    }
  })
}
function drawJam(dt) {
  for (const p of prints) {
    p.life -= dt
    g.save()
    g.globalAlpha = clamp(p.life * 2, 0, 0.8)
    oval(p.x, p.y, 4, 2, '#a42941')
    for (const dx of [-4, 0, 4]) oval(p.x + dx, p.y - 4, 1, 1, berry)
    g.restore()
  }
  prints = prints.filter((p) => p.life > 0)
  if (!jam) return
  const { x, y } = jam
  oval(x, y + 2, 21, 9, '#80303380')
  for (const [i, c] of [ink, '#992038', '#da2347', '#fa4261'].entries()) {
    oval(x, y, 20 - i, 9 - i, c)
    oval(x - 15, y + 3, 8 - i, 6 - i, c)
    oval(x + 11, y - 4, 9 - i, 7 - i, c)
  }
  for (const [dx, dy] of [
    [-23, -4],
    [23, 5],
    [-8, 11],
  ]) {
    oval(x + dx, y + dy, 3, 2, plum)
    oval(x + dx, y + dy - 1, 2, 1, berry)
    px(x + dx - 1, y + dy - 2, milk)
  }
  r(x - 15, y - 3, 7, 2, '#ffb69d')
  r(x + 9, y - 7, 5, 1, milk)
  spark(x + 11, y + 3, '#ff9a91', 2 + round(sin(clock * 4)))
  // A sign over the spill marks the safe dash route.
  const h = y - 16 + round(sin(clock * 5))
  box(x - 6, h - 7, 13, 16, ink, 3)
  box(x - 5, h - 6, 11, 14, honey, 2)
  r(x - 1, h - 4, 3, 6, dark)
  r(x - 1, h + 3, 3, 2, dark)
}
function drawLabels(dt) {
  for (const l of labels) {
    l.t += dt
    g.save()
    g.globalAlpha = clamp((1.25 - l.t) * 4, 0, 1)
    g.font = '13px Jersey'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    const w = Math.ceil(g.measureText(l.text).width / 2) + 5
    const y = round(l.y - 12 * l.t)
    box(l.x - w, y - 8, w * 2, 16, ink, 3)
    g.fillStyle = l.color
    g.fillText(l.text, l.x, y + 1)
    g.restore()
  }
  labels = labels.filter((l) => l.t < 1.25)
}
function bonusBall() {
  if (!yarn) return
  const x = round(yarn.x),
    y = round(yarn.y)
  oval(x, y + 3, 11, 3, '#62213966')
  halo(x, y - 5, 25, butter, 0.8)
  for (let i = 0; i < 16; i++) r(x - i * yarn.dir, y + sin(i * 0.46 + clock * 8) * 2, 2, 2, butter)
  oval(x, y - 5, 9, 9, ink)
  oval(x, y - 5, 8, 8, topaz)
  oval(x - 1, y - 6, 7, 6, honey)
  for (let angle of [0, 0.55, 2.3, 2.8]) {
    const a = angle + yarn.life * 6 * yarn.dir
    const d = angle < 2 ? 2 : -2
    const cx = x + d * sin(a),
      cy = y - 5 - d * cos(a)
    line(cx - 6 * cos(a), cy - 6 * sin(a), cx + 6 * cos(a), cy + 6 * sin(a), angle < 2 ? '#c76525' : butter)
  }
  spark(x - 6, y - 11, milk, 2 + round(sin(clock * 10)))
}
function paintEffects(dt) {
  for (let f of fly) {
    f.time += dt
    const t = min(1, f.time / 0.34)
    if (t < 1)
      centered(
        pastries[f.kind][1],
        f.fromX + (f.x - f.fromX) * t,
        f.fromY + (90 - f.fromY) * t - 23 * sin(t * PI)
      )
    if (t >= 1 && !f.arrived) {
      f.arrived = true
      pop(f.x, 85, f.nice ? honey : mint, 14)
    }
    if (f.points && f.time > 0.22) {
      let y = round(71 - 19 * (f.time - 0.22)),
        x = f.x + 31
      g.save()
      g.globalAlpha = min(1, (1.1 - f.time) * 6)
      let col = f.nice ? butter : '#93ffd2'
      box(x - 19, y - 7, 38, 14, ink, 3)
      g.fillStyle = col
      g.font = '14px Jersey'
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.fillText('+' + f.points, x, y + 1)
      if (f.nice) {
        spark(x - 18, y - 4, honey, 3)
        spark(x + 18, y + 4, honey, 3)
      }
      g.restore()
    }
  }
  fly = fly.filter((f) => f.time < 1.1)
  for (let p of puffs) {
    p.x += dt * p.dx
    p.y += dt * p.dy
    p.life -= dt
    g.save()
    g.globalAlpha = max(0, p.life)
    const size = 3
    oval(round(p.x), round(p.y), size, size, milk)
    g.restore()
  }
  puffs = puffs.filter((p) => p.life > 0)
  for (let p of sparks) {
    p.life -= dt
    p.x += dt * p.dx
    p.y += dt * p.dy
    p.dy += dt * 140
    spark(p.x, p.y, p.c, p.life > 0.4 ? 2 : 1)
  }
  sparks = sparks.filter((p) => p.life > 0)
}
function draw(dt) {
  clock += dt
  if (mode === 'play') advance(dt)
  if (mode === 'closing' && (tier -= dt) <= 0) finishPanel()
  blit(interior, 0, 0)
  for (let p of flakes) {
    p.y = (p.y + dt * p.v) % 79
    p.x = (p.x + dt * 3) % 416
    const x = p.x % 104
    if (
      p.x > 58 &&
      p.x < 358 &&
      (x < 43 || x > 61) &&
      abs(x - 26) > 3 &&
      abs(x - 76) > 3 &&
      p.y > 17 &&
      abs(p.y - 47) > 2
    )
      r(p.x, p.y, p.s, p.s, '#fffcf1bf')
  }
  for (const [x, y, c] of lamps) halo(x, y, 8, c, 0.43 + sin(clock * 3 + x) * 0.23)
  for (const x of [155, 259]) {
    halo(x, 42, 20, '#ffb331', 0.32 + 0.08 * sin(clock * 2 + x))
    for (let j = 0; j < 3; j++) {
      let a = (clock * 8 + 5 * j) % 15
      r(x + sin(a / 2) * 2, 82 - a, 2, 3, '#fff4ce9a')
    }
  }
  for (const o of orders) if (o) order(o)
  drawJam(dt)
  if (goal) {
    oval(goal.x, goal.y, 9, 4, milk)
    oval(goal.x, goal.y, 7, 3, '#d67746')
    px(goal.x, goal.y, milk)
  }
  bonusBall()
  drawBaker()
  blit(front, 0, 0)
  ovens()
  paintEffects(dt)
  drawLabels(dt)
  display.refresh()
}
class Bakery extends Phaser.Scene {
  preload() {
    for (let [id, url] of Object.entries(sprites)) this.load.image(id, url)
  }
  create() {
    for (let id in sprites) frames[id] = this.textures.get(id).getSourceImage()
    pastries = [0, 1, 2].map((i) => [pastry(i, false), pastry(i)])
    interior = backdrop()
    front = kitchen()
    flakes = Array.from({ length: 102 }, () => ({
      x: rnd() * 416,
      y: rnd() * 79,
      v: 7 + rnd() * 15,
      s: rnd() > 0.9 ? 2 : 1,
    }))
    hudArt()
    display = this.textures.createCanvas('bakery', W, H)
    this.add.image(0, 0, 'bakery').setOrigin(0)
    g = display.context
    g.imageSmoothingEnabled = false
    $('volume').value = volume
    $('percent').textContent = volume + '%'
    $('effects').firstElementChild.textContent = fxEnabled ? 'Effects on' : 'Effects off'
    reset()
    bind()
    fit()
  }
  update(time, ms) {
    if (mode !== 'paused' && mode !== 'end') draw(min(ms / 1000, 0.08))
  }
}
document.fonts.load('14px Jersey').then(
  () =>
    new Phaser.Game({
      type: Phaser.CANVAS,
      width: W,
      height: H,
      parent: 'playfield',
      scene: Bakery,
      roundPixels: true,
      pixelArt: true,
      banner: false,
      audio: { noAudio: true },
      input: { mouse: false, keyboard: false, touch: false },
    })
)
