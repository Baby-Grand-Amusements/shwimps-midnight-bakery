const fs = require('node:fs'),
  path = require('node:path')
const root = path.resolve(__dirname, '..')
const read = (p) => fs.readFileSync(path.resolve(root, p), 'utf8')
const pack = (p) => fs.readFileSync(path.resolve(root, p)).toString('base64')
const catNames = [
  'shwimp',
  'catherine',
  'biscuit',
  'mochi',
  'pickles',
  'beans',
  'waffles',
  'void',
  'reginald',
  'nugget',
]
const sprites = {}
for (const cat of catNames) {
  for (const pose of cat === 'shwimp'
    ? ['sit', 'purr', 'd0', 'd1', 'd2', 's0', 's1', 's2', 'u0', 'u1', 'u2']
    : ['sit', 'purr']) {
    const id = cat + '_' + pose
    sprites[id] = 'data:image/png;base64,' + pack('assets/cats/' + id + '.png')
  }
}
const dependencies = 'node_modules/'
const font = dependencies + '@fontsource/jersey-10/',
  phaser = dependencies + 'phaser/'
const files = {
  FONT_HERE: pack(font + 'files/jersey-10-latin-400-normal.woff2'),
  SPRITES_HERE: JSON.stringify(sprites),
  LICENSES_HERE:
    '\n' +
    [
      read('assets/NOTICE.md'),
      'Original game and build code',
      read('LICENSE'),
      'Third-party notices',
      read(phaser + 'LICENSE.md'),
      read(dependencies + 'eventemitter3/LICENSE'),
      read(font + 'LICENSE'),
      'shwimp-scores',
      read('vendor/shwimp-scores.LICENSE.txt'),
    ].join('\n\n') +
    '\n',
  PHASER_HERE: read(phaser + 'dist/phaser.min.js'),
  AUDIO_HERE: 'data:audio/mpeg;base64,' + pack('assets/OvenMittens.mp3'),
  // Semicolons on both sides, or the lines around it would run into the library.
  GAME_HERE:
    ';\n' +
    read('vendor/shwimp-scores.js') +
    '\n;\n' +
    ['pixel', 'bakery', 'game'].map((name) => read('src/' + name + '.js')).join('\n'),
}
let html = read('src/index.html')
for (const [marker, source] of Object.entries(files)) {
  if (html.split(marker).length !== 2) throw Error('Check ' + marker)
  html = html.replace(marker, () => source.replaceAll('</script', '<\\/script'))
}
for (const [, js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new (require('node:vm').Script)(js)
const output = path.join(root, 'dist')
fs.mkdirSync(output, { recursive: true })
fs.writeFileSync(path.join(output, 'index.html'), html)
console.log('Built dist/index.html')
