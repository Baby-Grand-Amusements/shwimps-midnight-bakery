# Shwimp’s Midnight Bakery · Tray Dash

**[Play in your browser](https://baby-grand-amusements.github.io/shwimps-midnight-bakery/)** · [Download for offline play](https://github.com/dills122/shwimps-midnight-bakery/releases/latest/download/shwimps-midnight-bakery.html) · [Deployment status](https://github.com/dills122/shwimps-midnight-bakery/actions/workflows/pages.yml)

Shwimp promised the entire village a midnight snack. Catherine, her big sister and CEO, has authorized the use of both paws.

[![Shwimp carries a jam star and a bear bun to Catherine’s table in the snowy village bakery](docs/gameplay.png)](https://baby-grand-amusements.github.io/shwimps-midnight-bakery/)

## Your first shift

Walk down to a glowing oven to pick up a pastry. Head up to a cat whose order bubble turns green. Shwimp handles pickup and delivery automatically. Try carrying two treats and serving both before you go back for more.

Serve **12 treats** at your own pace. The clock starts on your first move. Finish the shift to try **Late rush**, where you have 35 seconds to serve 15 treats.

| Action | Keyboard | Mouse or touch |
| --- | --- | --- |
| Move | WASD or arrows | Tap a destination or drag to steer |
| Dash | Space or Shift | Dash button |
| Pause and help | P or Escape | Pause button |
| Restart | R while paused or after a shift | Restart or Play again |
| Sound | M to mute or unmute | Speaker for music volume and effects |

Every delivery recharges your dash. Your best scores and audio preferences are kept in your browser when local storage is available.

## Tips, spills and a very important cat

- Each treat earns 100 coins. Carry two and deliver both before collecting another to double the second tip.
- Find the crown over **Catherine**. Bring both treats together for a 400-coin royal tray, including a 100-coin bonus. Two separate trips work too.
- Catch the golden yarn for 150 coins. Dash through jam for 25 coins, or walk around it. Stepping in a spill costs 20 coins and slows you briefly. Dash to shake it off.
- Stop at the wrong cat with a loaded tray and your next tip drops by 25 coins. You keep your treats. The penalty cannot stack, and passing by is safe.
- Finish without sticky paws or wrong stops for a **Spotless** shift. Earn 5 coins per second saved under a minute in the regular shift, or 10 per second left in Late rush.

## High scores

Finish a shift to land on a public scoreboard for today, this week and all time. The **Cozy shift** and **Late rush** each have their own. It appears beside your result.

- **A name is optional.** The game asks after your first finished shift, never before you play. Choose **Skip** and the score stays on your device.
- **Everyone can see your name and scores**, so don't use your full name. **Change name** beside your result also lets you remove all your scores.
- **One name works in every game** on this site that shares these scoreboards.
- **The game plays the same without a connection.** Your own bests are always kept on your device. A shift that started online and couldn't be posted is sent the next time you open the game, if that is within a day.

The game contacts `scores.shwimp.dev` when it shows a scoreboard, starts a shift or posts a score. If you choose a name, the service stores that name, your best scores, and your shifts from the last 7 days. It also keeps a scrambled fingerprint of your network and browser type for 30 days, to limit spam and to recognize you if you clear your browser. It never stores your network address.

## Play offline

[Download the standalone HTML file](https://github.com/dills122/shwimps-midnight-bakery/releases/latest/download/shwimps-midnight-bakery.html) and open it in a desktop browser. You can play without installing anything. Only the public scoreboards need a connection. The offline and hosted games keep separate saves.

## Build from source

Use Node.js 22 and npm. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run check
```

Open `dist/index.html` in a browser. That one file includes the sprites, soundtrack, font, game engine and dependency notices. You can copy it to another computer and play offline. After editing the sources, run `npm run build` to rebuild.

| File | Purpose |
| --- | --- |
| [src/game.js](src/game.js) | Phaser scene, orders, movement, scoring, sound and effects |
| [src/bakery.js](src/bakery.js) | Village, bakery and ovens |
| [src/pixel.js](src/pixel.js) | Drawing tools, pastries and chef’s hat |
| [src/index.html](src/index.html) | Layout, controls and build placeholders |
| [scripts/build.cjs](scripts/build.cjs) | Standalone HTML builder |
| [assets](assets) | Cat sprites and soundtrack |
| [vendor](vendor) | A built copy of the scoreboard library |

The scoreboard library has its own repository. To update it, run `npm run build` there and copy `dist/shwimp-scores.js` to `vendor/`. That repository's browser tests also play this game.

## Deployment

[GitHub Actions](.github/workflows/pages.yml) checks pull requests targeting `main`. Pushes to `main` build the game and publish the contents of `dist/` to GitHub Pages. You can also run the workflow manually from `main`. To deploy a fork, select **GitHub Actions** under **Settings → Pages**.

## Credits

- Shwimp and the cat sprites come from the Shwimp Valley v1 collection, used with permission.
- **Oven Mittens** is an original instrumental made with Sound and edited into a 40-second loop.
- [Phaser](https://phaser.io/) and [EventEmitter3](https://github.com/primus/eventemitter3) use the MIT license, and so does the scoreboard library, shwimp-scores. [Jersey 10](https://github.com/scfried/soft-type-jersey) uses the SIL Open Font License 1.1. The standalone game includes their license texts.

## License

The [MIT License](LICENSE) covers the original game code in [src/](src/) and the build script in [scripts/](scripts/).

**Artwork and music are excluded.** The [asset notice](assets/NOTICE.md) covers the artwork, Shwimp characters, soundtrack and gameplay screenshot, including copies embedded in the standalone game. If you adapt the code, use your own artwork and music or obtain permission from the rights holders.
