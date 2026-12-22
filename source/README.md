# Rebuilding the 3D file

`lab3d.js`, in the folder above, is generated from the sources here. Don't edit it by hand.

- `room3d.src.js`: the 3D room on the home screen
- `lab3d.src.js`: the 3D lab demos
- `salt3d.src.js`: the 3D salt harvester
- `entry.js`: joins the three together

## Steps

You need Node.js. In this folder, run:

```sh
npm ci
npm run build
```

`npm ci` installs the exact versions of three.js and esbuild listed in `package-lock.json`. `npm run build` replaces `../lab3d.js`. Open the site and check the 3D parts before you put it live.

`node_modules` is only needed while building and can be deleted afterwards. Git ignores it.

Keep `"type": "commonjs"` in `package.json`. Without it the build still works, but the output isn't byte for byte the same.
