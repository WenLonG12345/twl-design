# REVIEW: "Teh tarik, please" (v3)

28 s · 1920×1080 · 30 fps · 5 scenes (menu → page → paste overlay → wall → end).

## Creative calls
- Storyline A from STORYLINES.md. Not built: B "A year in 24 pixels" (festival montage on one grid cell) and C "Down the five-foot way" (endless zoom through an icon-drawn street).
- The Icons page is rebuilt in HTML from the site's own tokens, fonts (copied from .next) and layout values, checked against a headless-Chrome screenshot of /en/icons (assets/shots/). Icons are the real `iconDisplay()` markup from icons/index.ts (tools/inject-icons.mjs). Hover motions are the globals.css keyframes ported 1:1 to GSAP (assets/icon-fx.js).
- The menu (Teh tarik / Kopi / Kaya toast, RM prices) is an illustrative customer site, not a product claim. The "wrong" cup is Lucide's `coffee`, unnamed on screen.
- The filter re-render is instant, as on the site: there is no invented slide. The hover tint (terracotta) and the "Copied" state are the real CSS states.
- End card URL: design.twlworks.com/icons (confirmed from your Xiaohongshu post; /icons redirects by language).

## Measured vs looked at
- `check`: ok, 0 errors. Snapshots: QA frames from SPEC.md, the review sheets (beats, 6 seams, phone), and a 6-frame range across the payoff wave (motions confirmed to move: swing, pop, flip, rise, redraw).
- Sound: music bed "Malay pop" (HeyGen catalog bgm_014, 115 bpm), picked by you from the music picker artifact, plus bundled Pixabay SFX. Payoff wave on beat 38, logo on beat 48. Draft-render mix measured at −15.7 LUFS integrated, −1.1 dBTP, no clipping. **Measured, not heard.**
- v2: removed the hardcoded "50" from the claim ("Every icon has its own move."). Page counters and the wall grid are driven by assets/icons.json through tools/inject-icons.mjs.

## Weakest shot
- 3.6–5.4 page establish: the real UI at native size is small on a phone (only the hero headline reads). With more time: start at 1.3× on the hero, then pull out.
- 22.4–22.6: the converge-to-claim hand-off is now ~0.05 s, but it still reads as a vanish rather than icons forming the words.
- The track's outro starts at 25.5 s, so the end card sits on the quieter tail. The film cuts at 28 s with a 0.8 s fade.

## Warnings kept on purpose
- `text_below_floor` / `line_unread` on page UI (lede, card labels, counters): product context in the wide shot, never meant to be read.
- `font_face_local_only` (PingFang SC for 中文): fine for local renders. For a cloud render, add a CJK woff2 to assets/fonts.
- `escaped_container` on #page-cam: the camera wrapper is deliberately scaled and offset.

## Not in git
- `assets/music/malay-pop.wav` (HeyGen catalog track bgm_014, licensed through the HeyGen account, so it is kept out of this MIT repo). To restore it, sign in (`npx hyperframes auth login`) and fetch the track again with `npx hyperframes media-use resolve --type bgm`, or drop any track at that path.
- `.media/`, `renders/`, `.hyperframes/` and the Studio caches.
