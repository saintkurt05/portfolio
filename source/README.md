# Rebuilding the 3D file

`lab3d.js`, in the folder above, is generated from the sources here. Don't edit it by hand.

- `room3d.src.js`: the 3D room on the home screen
- `icons3d.src.js`: the eight objects on the shelves around the main TV
- `sprite.src.js`: draws `img/room-objects.webp`, the picture of those objects shown before the 3D loads or where it can't run. It isn't part of `lab3d.js`; redraw it if the objects change
- `lab3d.src.js`: the 3D lab demos
- `salt3d.src.js`: the 3D salt harvester
- `entry.js`: joins the three together
- `make-headers.mjs`: writes the security rules (`_headers`) on each upload. Not part of `lab3d.js`

## Steps

You need Node.js. In this folder, run:

```sh
npm ci
npm run build
```

`npm ci` installs the exact versions of three.js and esbuild listed in `package-lock.json`. `npm run build` replaces `../lab3d.js`. Open the site and check the 3D parts before you put it live.

`node_modules` is only needed while building and can be deleted afterwards. Git ignores it.

Keep `"type": "commonjs"` in `package.json`. Without it the build still works, but the output isn't byte for byte the same.
