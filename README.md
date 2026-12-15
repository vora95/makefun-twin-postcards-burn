# makefun-twin-postcards-burn

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vora95/makefun-twin-postcards-burn/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vora95/makefun-twin-postcards-burn/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Postcards** — two postcards, one of them is lying. Six hand-painted
scenes (Lantern Harbor, Garden Party, Night Market, Orbit Picnic, Forest
Camp, Bakery Window), each copied with 7–11 quiet lies: a recoloured
lantern, a vanished boat, a shifted planet, a swapped mushroom. Click a
difference in either picture and it rings on both; the big counter always
says how many are still hiding. Hints cost 75 points, wrong taps cost 25
points and 5 seconds, finishing fast earns a time bonus and up to three
stars. Every scene is drawn procedurally on canvas from an object list, so
the copy is a true mutation of the original — never a second painting.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# then serve game/ with any static server and open index.html
python3 -m http.server -d game 8080
```

Keyboard: `H` hint, `←`/`→` change postcard. No network, no dependencies,
sound is synthesized with WebAudio.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
