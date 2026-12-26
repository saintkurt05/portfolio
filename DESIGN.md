---
name: Kurt Encarnacion portfolio
description: A near-black page with one blue, tall condensed type and real projects as the pictures
colors:
  bg: "#070707"
  card: "#111111"
  blue: "#3b82f6"
  royal: "#2563eb"
  navy: "#0b1f4d"
  light-blue: "#60a5fa"
  ink: "#ffffff"
  mute: "#a1a1aa"
typography:
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "clamp(35px, 3.4vw, 54px)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Space Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
components:
  button-primary:
    backgroundColor: "{colors.royal}"
    textColor: "{colors.ink}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "#1d4ed8"
---

# Design System: Kurt Encarnacion portfolio

## Overview
A dark page where the size of the type and the real projects carry the personality. The front page opens with one giant PORTFOLIO, a cut-out portrait in front of it, and the salt run: SaltTech's own robot crosses behind the portrait and collects 80.58% of the salt on the letters. The rest stays.

**Key characteristics:** one blue, square corners, thin rules instead of boxes, 3D pictures of real work, plain words.

## Colors
- **Near-black** (#070707): the page. **Card** (#111111): demo and dialog surfaces.
- **Blue** (#3b82f6): numbers, small accents, focus. **Royal** (#2563eb): filled buttons. **Light blue** (#60a5fa): text links.
- **White** for headings, **gray** (#a1a1aa) for body text.
- Balatro's red and gold appear only inside Balatro's own art.

## Typography
- **Anton**, capitals: PORTFOLIO, headings and large numbers.
- **Satoshi**: all reading text. **Space Mono**: menu, labels, dates and terminal text.
- **Mr De Haviland**: only "Hello, I'm".

## Layout
Full-width sections split by 1px rules, with side padding of clamp(20px, 4.4vw, 72px). SaltTech and the quercetin study are edge-to-edge panels of touching photos from the research papers. The two security tools sit side by side between them, and the rest are a ruled list. Papers on the front page are one short row each. Breakpoints: 1240, 1100, 820, 559 and 360px.

## Elevation & Depth
Mostly flat. Depth comes from the 3D pictures and the portrait in front of the type. Blue glow is for hover and stages, not for labels.

## Shapes
Square corners. Circles only around icons.

## Components
- **Buttons:** at least 44px high, square, filled royal blue or outlined.
- **Salt run (`hero.js`):** plays once for 4.3 seconds and can be replayed. It stops when off screen, hidden, or when Packet Mode opens.
- **Terminal, demo stage, case study dialog, Packet Mode:** each keeps its own controls and address.

## Do's and Don'ts
### Do:
- **Do** let real project facts drive a visual idea.
- **Do** give every motion a still version for reduced motion.
- **Do** use real build and lab photos where they exist, in their natural color.
- **Do** show who did what beside each project.
### Don't:
- **Don't** use generic cards, rounded panels, stock icon rows or device mockups.
- **Don't** use AI-generated pictures.
- **Don't** add colors outside black, white, gray and blue.
- **Don't** stretch PORTFOLIO's treatment to other headings.
