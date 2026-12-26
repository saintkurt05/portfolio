---
name: Kurt Encarnacion portfolio
description: A pixel-art salt field at dusk, then a light, quiet page with real photos and screenshots
colors:
  paper: "#f4f6fb"
  card: "#ffffff"
  ink: "#0b1136"
  mute: "#4b5475"
  line: "#dce1ee"
  blue: "#1d4ed8"
  cream: "#fff8ec"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(36px, 4vw, 56px)"
    fontWeight: 300
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.1em"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "99px"
    height: "44px"
---

# Design System: Kurt Encarnacion portfolio

## Overview
The page opens on a full-screen pixel scene: a Cavite salt field at dusk, where a small pixel Kurt walks back and forth raking salt while SaltTech's robot sweeps. Everything after it is a light page where real pictures do the talking.

**Rules for pictures:** only real photos from the research and real screenshots of the sites and tools. No generated art and no 3D illustrations as covers. On the project cards each picture is redrawn at 160 by 100 pixels in its own 20 colors (`img/pixel/`), and hovering or focusing the card shows the sharp original.

## Colors
Salt-white paper, navy ink, one blue for links and figures. The sunset colors stay in the opening. Screenshots keep their own colors.

**Dark windows:** the 3D demo stage, the Balatro terminal and Packet Mode redefine the same color variables to a dark set (`widgets.css`). Use the variables, not fixed colors, so shared parts work in both.

## Typography
- **Newsreader** light, sentence case: headings and figures.
- **Satoshi**: reading text, menu, buttons and capital labels.
- **Space Mono**: dates, roles and terminal text.

## Layout
A 1200px column. Projects are nine equal cards, three across, then two, then one. About, Experience, Pageantry and Contact put a small label on the left and content on the right. 1px lines separate sections. Breakpoints: 1180, 1000, 820, 620 and 360px.

## Shapes
Cards and windows: 8px corners. Buttons: full pills, at least 44px high.

## Motion
Headline words rise once, sections fade up, and figures count. The scene redraws nine times a second and stops when off screen or behind a dialog. With reduced motion it is a still picture.
