# Project facts and rules

Last checked: 22 December 2026. Confirm line numbers and sizes before relying on them.

## Stack
- One page: `index.html` holds the HTML, CSS and most JavaScript. Content sits in the block marked `EDIT YOUR CONTENT HERE`.
- `lab3d.js` is built from `source/entry.js`, `room3d.src.js`, `lab3d.src.js` and `salt3d.src.js` with three.js and esbuild. It loads on demand.
- `balatro.js` is Kurt's C program compiled to WebAssembly.
- No framework, package.json, linter, type checker or tests. `scripts/check.mjs` in this skill is the automated check.
- Live at https://kurt-encarnacion.pages.dev (Cloudflare Pages). `sh update-site.sh` uploads only the files listed in it. After deploying, compare the live page with the local file several times: the old copy can linger briefly.

## Never
- Open or print `.env`, or put a key in browser code.
- Show Kurt's home address or mobile number.
- Show readable signatures on certificates.
- Edit the original resume files outside this project.
- Deploy, delete files or change site code without Kurt's approval.

## Content rules
- Use only facts Kurt supplied. Ask instead of inventing.
- Kurt is a first-year Information Security student developing cybersecurity skills, not an experienced professional.
- PHOTOSYNTHESIS: Sean Michael Caguiwa is the main proponent and developer; Kurt helps enhance the code.
- Looking for: an entry-level internship to learn the basics, on-site or remote. No dates given yet.
- SaltTech: Kurt led the development, wrote the Arduino code and built the robot.
- SEATRACK: Kurt is project leader and came up with the main idea. Sean Michael Caguiwa wrote the code; Kurt helped. Always credit Sean for the code.
- Quercetin study: co-lead. QuakEscape: co-lead; another student entered it and placed 2nd.
- Quercetin results are laboratory and computational findings, never proven treatment.
- AI assistance stays disclosed where the site mentions it.
- Strava: link only, no activity data.
- Use they/them for Kurt in reports unless told otherwise. The site itself says He/Him.

## Design preferences Kurt has confirmed
- Dark retro security room with 3D TVs, blue glow, and a KE monogram with a small gold crown (the crown-in-shield logo was dropped: it looked like Clash Royale)
- The crown-and-gold pageant section with the serif type. A plain editorial version was tried and rejected as less personal.
- Actions are Phosphor duotone icons with small labels in equal-width columns, not boxed buttons
- Startup: KE logo, network lines, name, "Security. Innovation. Presence.", about 2 seconds, once per visit, CSS only, never on direct links or with reduced motion
- Keep decoration calm: no wires between the TV and objects, objects large on round pedestals, SaltTech featured on the main TV
- Recruiter View (`#recruiter`) and the Cybersecurity page (`#cybersecurity`) are filled from the `recruiter` and `security` lists. Add only finished work; empty groups say so.
- QuakEscape 3D planner (`#planner`, Research > 3D models): a demo made for the site with a made-up floor and numbers. Never call it the team's app or show its numbers as results. `HALLS` in index.html and `spots` in source/lab3d.src.js must keep the same order.
- Security headers: `source/make-headers.mjs` writes them on every upload. Scripts are allowed by SHA-256, so don't add onclick-style attributes, and list any new outside service there.
- Headline (25 Dec 2026): "Information Security student who builds things you can test". Always write "Information Security student", never just "Security student". Share picture: `img/share-portfolio.jpg`, a picture of the hero. Remake it if the hero changes.
- Removed 25 Dec 2026, don't bring back: AI tool logos, the "Just for fun" bar, Christmas Date, "Penetration testing" as an interest. AI help stays credited on each project.
- One scrolling page in black, white and blue, no red, no 3D room (25 Dec 2026; the old TV room is in Git history, commit 2dd787c). The hero is one full-height PORTFOLIO behind the portrait, fading down. Facts live in `content.js`, demos and pop-ups in `site.js`, their styles in `widgets.css`.
- Type (chosen 22 Dec 2026): Martian Mono for headings (terminal), Pixelify Sans for the game, Barlow Condensed italic for Strava, Bodoni Moda for pageants, Plus Jakarta Sans for reading text
- Cybersecurity stays the main identity; pageantry and modeling support it
- Light and dark themes, smooth transitions, sounds off until chosen

## Open questions for Kurt
- Which special award came from which pageant?
- Is it "Best in Futuristic Future Wear" or "Futuristic Wear"?

## Research papers
- `manuscripts.js` holds every paper's details. `source/build-research.mjs` makes `research/` and the cards in `index.html`; don't edit those by hand.
- Only trimmed copies from `add-paper.sh` go in `manuscripts/`. The originals hold home addresses, phone numbers, signatures and consent forms and must never be uploaded.
- Never guess a contribution. A paper with none listed stays a draft and isn't uploaded.
