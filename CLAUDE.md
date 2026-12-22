# Notes for Claude

This repo holds three things:

- **Data science notebooks** (`*.ipynb`, `README.md`): the owner's MIT applied
  data science portfolio. Don't change them unless asked.
- **Spire** (`spire/`): an original, ad-free phone game the owner plays.
  GitHub Pages serves it from `main` at
  https://anthonyjansenportfolio.github.io/Portfolio/spire/
- **Holdfast** (`holdfast/`): an original, ad-free solo kingdom strategy game,
  set up the same way, at
  https://anthonyjansenportfolio.github.io/Portfolio/holdfast/
  Read `holdfast/README.md` first. It is horizontal only, including when the
  phone is held upright. Test with `node holdfast/tools/smoke.js`.
  The owner wants finished, tested Holdfast updates released to `main` without
  being asked each time.

Before working on Spire, read `spire/README.md` (code layout, release steps,
balance targets, phone gotchas) and the top of `spire/CHANGELOG.md`.

Spire essentials:

- Everything is in `spire/index.html`. No build step, no dependencies.
- Every release bumps `VERSION` in `index.html` and `spire/version.json` to the
  same number and adds a player-facing `CHANGELOG.md` entry.
- Test with `node spire/tools/smoke.js`. Check balance with
  `node spire/tools/sim.js` instead of guessing.
- The owner plays on an iPhone 16 Pro (402×874 points) from the home screen,
  upright and sideways. Design and test for that screen only, and mind the
  safe areas (Dynamic Island).
- A change reaches the owner's phone only once it is on `main`.
- Never commit screenshots or scratch files.
