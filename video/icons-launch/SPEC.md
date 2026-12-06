# SPEC: "Teh tarik, please" (Regional Icons launch)

GOAL:    A Malaysian/SEA web builder leaves knowing Design Library has 50 free local icons (teh tarik, 红包…), searchable in English or 中文, each with its own motion, at design.twlworks.com/icons.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    28 s x 30 = 840 frames. Music: HeyGen catalog bgm_014 "Malay pop" (assets/music/malay-pop.wav), 115 bpm, 15.65 frames/beat.
         Energy lift 8.38 s (beat 16) under the card push; beat 38 (19.845) = payoff wave; beat 48 (25.075) = logo; outro from 25.5.

LOOK:    The site itself, light mode.
         ground   paper #F2EEE6 (oklch 95% .012 82); paper-2 #EAE5DB for the menu world
         card     #F8F6F2, rule #DCD5C8 1px, radius 16
         ink      #1C1A18 · ink-2 #3E3A35 · muted #6B655C
         accent   terracotta #C4702C (fill), #A0561F (text): only the strike, the hover tint (real :hover),
                  the word "moves", the logo bar. Nowhere else.
         ok       #2F7A4E (real "Copied" state)
         stage    charcoal #1C1A18 / cream #EFEBE3 (paste beat colour flood only)
         display  Outfit 600, tracking -0.035em; titles 84 px (7.8% H)
         body     IBM Plex Sans 400/500/600 (site's own woff2); UI at native size inside the camera
         mono     IBM Plex Mono 500 for the real "50 ICONS / 1 SHOWN" counters and the URL only
         CJK      PingFang SC (local)
         medium   product UI, flat: no shadows except the card's real none; no grain, no vignette, no glow
         icons    the real bodies from icons/index.ts: 24 grid, stroke 1.5, round caps, currentColor
OBJECTS: kopitiam menu card (header "Menu", rows icon · name · dotted leader · RM price);
         the real Icons page (nav, hero "Icons for local businesses." with terracotta underline, lede, 50 ICONS,
         search, 6-col card grid with Copy SVG / Download); cursor = macOS arrow, 60 px tall, black with white rim.
MOTION:  enter expo.out 0.5–0.7 s · camera power2.inOut 0.6 s · zoom-through power3.in 0.45 s ·
         exit power3.in 0.25 s · carry 0.6 s power3.inOut with blur peak 6 px · titles: per-word blur 8→0 in 0.15 s, 0.07 s apart, no translate.
         Icon motions copied 1:1 from globals.css "Icon motions" keyframes (lift, wiggle, swing, spin…), durations as CSS.
         Typing 0.075 s/char latin, 0.18 s/char CJK.

SHOTS:
  01 menu    0.0–3.6   Menu card left (x160–1080), generic Lucide cups by Teh tarik / Kopi. 0.7 terracotta strike draws over the
                       Teh tarik cup (0.35 s). Title right: "That's coffee, not teh tarik." 1.0–3.2. 3.0 cup drops away; 3.15 zoom
                       through the empty icon slot (power3.in) → its card fill becomes the page. SFX whoosh-short 0.7, whoosh 3.2.
  02 page    3.6–21.2  Real Icons page under one camera.
                       3.6 lands (scale 1.06→1, expo.out). Hero underline draws under "local" 4.0. Read 1.8 s.
                       5.6 camera pushes to search (s 2.6). 6.3 types "teh tarik" (key ticks). 7.0 grid re-renders: 1 card, "1 shown".
                       7.4 camera pulls to s 1.2 (see the emptied grid + count), 8.4 pushes into the card (s 4.2).
                       9.2 cursor enters from bottom-right, 9.8 hovers card → real hover: glyph turns terracotta, lift plays (0.8 s), again 10.9.
                       12.0 cursor → Copy SVG, 12.6 click → "Copied" green. (paste overlay covers 13.2–16.4)
                       16.4 page revealed at search zoom; 16.6 select-all, 16.9 types 红, 包. Title "Search in English or 中文" 16.6–19.4.
                       17.6 red packet card, push in 18.2, cursor hover 18.8 → wiggle (0.8 s). 20.4 hand-off to wall.
  03 paste  13.2–16.4  Overlay. Menu whips in from left (0.35 s) while the copied glyph carries from the card to the Teh tarik slot
                       (lands 13.8, pop). 14.4 colour flood: menu card charcoal, text + icon cream together. Title right
                       "It takes your text colour." 14.5–16.2. 16.1 menu whips up out. SFX whoosh-short 13.2, pop 13.85, whoosh 16.1.
  04 wall   20.4–25.4  Red packet glyph carried from the card to the centre cell of a 10×5 wall of all 50 icons (cell 150 px,
                       glyph 88 px). Others draw in by distance from it (stroke draw 0.9 s, 0.09 s per shape, like the site).
                       22.4 payoff: every icon plays its own real motion in a diagonal wave (0.035 s/cell). Riser tail → impact 22.4.
                       24.8 icons converge into the centre (power3.in 0.45 s).
  05 end    22.4–28.0  "Every icon has its own move." per-word, "move." terracotta, 22.44–24.9. 25.1 logo square springs in
                       (damping ~0.75), bar fills L→R terracotta, "Design Library" wipes in, "design.twlworks.com/icons" under it.
                       Hold to 28.0 under the music fade. SFX pop 25.03.

BANNED:  dark void; glow/particles; mono caps labels as decoration; three cards in a row; title over dimmed screenshot; docked logo;
         every element fade+slide-up; titles drifting after landing; invented UI controls; claims not in the source
         (no "faster"; never a hardcoded icon count in titles: the set grows. UI counts come from icons.json); naming or mocking Lucide (its cup appears unnamed as "the generic icon").
QA:      0.0 (thumbnail: menu + cup readable) · 1.5 (strike + title) · 3.3 (zoom through mid-frame) · 4.8 (page hero) ·
         6.8 (search "teh tarik") · 7.8 (1 shown) · 10.2 (terracotta teh tarik lifted) · 12.7 (Copied) · 13.5 (carry mid) ·
         15.0 (charcoal menu, cream icon) · 17.2 (红包 typed) · 19.0 (wiggle) · 21.0 (wall drawing) · 23.0 (wave) ·
         26.6 (claim) · 30.0 (end card).
