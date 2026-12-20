# Field Day

**One new coding puzzle every day of 2027. Working out which toolkit cracks it is part of the puzzle.**

▶ **Play it: [jjzsilva9.github.io/field-day](https://jjzsilva9.github.io/field-day/)** (opens 1 January 2027; day one is up as a preview)

![A Field Day puzzle](docs/puzzle.png)

Field Day is for people who love the daily-puzzle habit but want to stretch into new areas. Each day there is one short story with a problem in it. It never says what kind of problem it is. It might yield to signal processing, image analysis, a bit of machine learning, a graph algorithm or an optimisation solver, and spotting that is half the fun. You copy your input, solve it on your own machine in whatever language you like, and paste the answer back. Nothing runs on the site and there's no editor: just you, your tools, and the problem.

## Two parts

Both parts use the same input. Part 1 asks the story's question. Part 2 unlocks once Part 1 is right and tweaks the question, so you change your code rather than your data. Often the tweak makes a slow approach too slow, and that is where the right toolkit earns its keep. If you're stuck, every part has a hidden hint that suggests a way to look at the problem, without naming a library or function. It stays folded away unless you open it.

Every puzzle is part of one story: a year-long expedition up Mount Halden, from the village of Hollin in the meadows to the summit, following the trail of Oskar, a surveyor who went up alone and never came back down. Along the way you climb with Dot, Bram, Teo, Ines and Mags. Whoever brings you the day's problem stands next to your climber in the picture, and every problem comes with a worked example. Think of it like the crossword or sudoku in a newspaper, but for people who code: it is meant to be solved by hand, without AI. Documentation, search and libraries are all welcome.

## Real images for the vision puzzles

Vision inputs are photo-like greyscale images in plain PGM format, which most image libraries open directly.

![A scree slope with painted markers](docs/vision.png)

## Climb as you solve

Every star takes your expedition 50 m higher, and the scenery changes as you climb. Solve at least one part a day to keep your streak going, and a tent goes up for every day you play.

| | |
| --- | --- |
| ![Meadows](docs/zone-meadows.png) | **The meadows**, from 0 m |
| ![Pine forest](docs/zone-forest.png) | **The pine forest**, from 500 m |
| ![Red crags](docs/zone-crags.png) | **The red crags**, from 1,500 m |
| ![Snowfields](docs/zone-snow.png) | **The snowfields**, from 3,000 m |
| ![High summit](docs/zone-summit.png) | **The high summit**, from 5,000 m |

## Track your progress

See your streak, your stars, and how many puzzles you've solved both parts of. Progress is saved in your browser, or in a secret gist on your own GitHub account if you sign in with GitHub.

![Stats page with sample progress](docs/stats.png)

Every day since launch stays playable from the calendar, so you can catch up on ones you missed.

---

## How it's built

Field Day is a static site on GitHub Pages with no server and no database. The puzzles live in a private repository, so nobody can see a day before it is released. Just after midnight UK time, the deploy job generates that day's puzzle and publishes it with the site. It makes no commits. Progress stays in your browser, or in a secret gist on your own GitHub account. Signing in uses a tiny free Cloudflare Worker that stores nothing (see [worker/README.md](worker/README.md)).

To run it locally, generate the released days from the private repo with `node ../field-day-puzzles/release.js site`, then serve the `site` folder with any static server, such as `python3 -m http.server --directory site`.
