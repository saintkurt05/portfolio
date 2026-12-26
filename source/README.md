# Rebuilding the 3D file

`lab3d.js` and `packet3d.js` are generated from the sources here. Don't edit them by hand. The old page with the 3D room is in Git history (commit 2dd787c).

- `room3d.src.js`: the old 3D room. No longer part of the build
- `icons3d.src.js`: the eight objects on the shelves of the old 3D room. No longer part of the build
- `sprite.src.js`: draws `img/room-objects.webp`, the picture of those objects on the old page
- `lab3d.src.js`: the 3D lab demos
- `salt3d.src.js`: the 3D salt harvester
- `entry.js`: joins the demos and the robot together
- `salt-robot.src.js`: the robot model, shared by the demos and Packet Mode
- `packet3d.src.js`: the 3D network of Packet Mode, built into `packet3d.js`, which loads only when Packet Mode opens
- `../packet.js`, `../packet.css`: Packet Mode's twelve stops: small cards, buttons, addresses and timeline (hand-written, not built)
- `../motion.js`, `../motion.css`: movement and the exploded views (hand-written, not built)
- `balatro-cover.src.js`: draws the old 3D cover of the Balatro Assist card. No longer used: `img/balatro.webp` is now a picture of the real title screen
- `balatro-wasm/`: compiles the C game to WebAssembly and puts it in `../balatro.js`. Run `sh balatro-wasm/build.sh <Balatro Assist folder>` after the game changes
- `photosynthesis-cover.src.js`: draws `img/photosynthesis.webp`, the 3D cover of the PHOTOSYNTHESIS card
- `security-covers.src.js`: draws `img/albularyo.webp` and `img/phishing.webp`, the 3D covers of the two security tools
- `make-headers.mjs`: writes the security rules (`_headers`) on each upload. Not part of `lab3d.js`

## Steps

You need Node.js. In this folder, run:

```sh
npm ci
npm run build
```

`npm ci` installs the exact versions of three.js and esbuild listed in `package-lock.json`. `npm run build` replaces `../lab3d.js` and `../packet3d.js`. Open the site and check the 3D parts before you put it live.

`node_modules` is only needed while building and can be deleted afterwards. Git ignores it.

Keep `"type": "commonjs"` in `package.json`. Without it the build still works, but the output isn't byte for byte the same.

`build-research.mjs` and `prepare-pdf.swift` make the research pages. See [RESEARCH.md](RESEARCH.md).

`hero-robot.src.js` draws `img/hero-robot.webp`, the robot that crosses the front page in `hero.js`. It uses the same model as the demos (`salt-robot.src.js`).
