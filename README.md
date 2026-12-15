# makefun-twin-postcards-burn

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vora95/makefun-twin-postcards-burn/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vora95/makefun-twin-postcards-burn/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Postcards — 8 painted scenes, 85 lies, 3 modes, one copy is lying.**
Eight dense hand-painted postcards (Lantern Harbor, Garden Party, Night
Market, Orbit Picnic, Forest Camp, Bakery Window, Coral Reef, Alpine
Village) hide 85 differences in total — 8 to 13 quiet lies per scene: a
recoloured lantern, a vanished boat, a shifted planet, a swapped mushroom,
a fish turned jellyfish, a snowman shrunk. Three modes: Classic (wrong
taps cost 25 points and 5 seconds), ⚡ Blitz (a countdown that wrong taps
and hints eat into, bonus for seconds left), and Zen (no time penalties at
all). Consecutive finds build a streak bonus (up to +150 per find), and a
2× magnifier lens follows your mouse over either panel. Click a difference
in either picture and it rings red with a check on both panels; the big
STILL HIDING counter and its pips always say how many are left. Three hints
per postcard (a dashed ring on the copy, −75 points each), finishing earns
up to three stars plus an 8-postcard delivery map, and your best time per
postcard is kept. Keyboard: `H` hint, `M` magnifier, `←`/`→` flip
postcards; sound is synthesized live with WebAudio, no audio files. Every
scene is drawn procedurally on canvas — textured backdrop, distant
silhouettes, light rays, drop shadows — from one object list, so the copy
is a true mutation of the original, never a second painting.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# then serve game/ with any static server and open index.html
python3 -m http.server -d game 8080
```

Keyboard: `H` hint, `M` magnifier, `←`/`→` change postcard. No network, no dependencies,
sound is synthesized with WebAudio.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
