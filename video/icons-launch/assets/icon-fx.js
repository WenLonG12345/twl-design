// The site's icon motions (app/[locale]/globals.css "Icon motions"), ported 1:1 to GSAP so every frame is seekable.
// A part marked .m moves on its own (translate in 24-grid user units); otherwise the whole <svg> moves (CSS px, scaled by k).
(function () {
  const OUT = "power3.out"; // ≈ --ease-out cubic-bezier(.16,1,.3,1) per keyframe segment
  // name: [duration, transform-origin, ease per segment, repeat count, keyframes]
  const M = {
    swing: [0.8, "50% 0%", OUT, 1, { "20%": { rotation: 14 }, "45%": { rotation: -10 }, "70%": { rotation: 5 }, "85%": { rotation: -2 }, "100%": { rotation: 0 } }],
    sway: [0.8, "50% 100%", OUT, 1, { "25%": { rotation: -7 }, "60%": { rotation: 5 }, "85%": { rotation: -2 }, "100%": { rotation: 0 } }],
    bounce: [0.8, "50% 100%", OUT, 1, { "30%": { y: -3 }, "50%": { y: 0, scaleX: 1.06, scaleY: 0.94 }, "65%": { y: -1.5, scaleX: 1, scaleY: 1 }, "80%": { y: 0 }, "100%": { y: 0, scaleX: 1, scaleY: 1 } }],
    pop: [0.8, "50% 50%", OUT, 1, { "35%": { scale: 1.18 }, "60%": { scale: 0.94 }, "80%": { scale: 1.04 }, "100%": { scale: 1 } }],
    spin: [0.8, "50% 50%", OUT, 1, { "100%": { rotation: 360 } }],
    wiggle: [0.8, "50% 50%", OUT, 1, { "15%": { rotation: -10 }, "35%": { rotation: 9 }, "55%": { rotation: -6 }, "75%": { rotation: 3 }, "100%": { rotation: 0 } }],
    shake: [0.8, "50% 50%", OUT, 1, { "15%": { x: -1.5 }, "35%": { x: 1.5 }, "55%": { x: -1.5 }, "75%": { x: 1.5 }, "100%": { x: 0 } }],
    beat: [0.8, "50% 50%", OUT, 1, { "20%": { scale: 1.12 }, "40%": { scale: 0.97 }, "60%": { scale: 1.12 }, "80%": { scale: 0.97 }, "100%": { scale: 1 } }],
    tilt: [0.8, "60% 70%", OUT, 1, { "40%": { rotation: -22 }, "60%": { rotation: -22 }, "100%": { rotation: 0 } }],
    lift: [0.8, "50% 50%", OUT, 1, { "35%": { y: -3.5 }, "55%": { y: -3.5 }, "75%": { y: 0.5 }, "100%": { y: 0 } }],
    rise: [1.2, "50% 50%", "none", 2, { "0%": { y: 2, opacity: 0 }, "40%": { opacity: 1 }, "100%": { y: -2.5, opacity: 0 } }],
    flicker: [0.6, "50% 100%", "none", 3, { "0%": { scale: 1, opacity: 1 }, "25%": { scaleX: 0.85, scaleY: 1.15 }, "50%": { scaleX: 1.1, scaleY: 0.9, opacity: 0.7 }, "75%": { scaleX: 0.95, scaleY: 1.08 }, "100%": { scale: 1, opacity: 1 } }],
    float: [1.6, "50% 50%", "sine.inOut", 1, { "50%": { y: -2.5 }, "100%": { y: 0 } }],
    flip: [0.8, "50% 50%", OUT, 1, { "50%": { scaleX: -1 }, "100%": { scaleX: 1 } }],
  };

  const shapes = (el) => el.querySelectorAll("path,rect,circle,ellipse,line,polyline,polygon");
  // Load animation: every stroke draws in over 0.9 s, 0.09 s apart per sibling (capped at the 5th), like `.draw svg *`.
  function draw(tl, svg, at, dur, redraw) {
    shapes(svg).forEach((s) => {
      const i = Math.min([...s.parentNode.children].indexOf(s), 4);
      tl.fromTo(s, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: dur || 0.9, ease: "expo.out", immediateRender: !redraw }, at + i * 0.09);
    });
  }

  // Hover motion. k = rendered svg size / 48 (the site's card glyph), so CSS px translate on the whole svg keeps its proportion.
  // Returns the time it ends.
  function play(tl, svg, at, k) {
    const name = svg.dataset.motion || "draw";
    if (name === "draw") { draw(tl, svg, at, 0.8, true); return at + 1.2; }
    const [dur, origin, easeEach, n, frames] = M[name];
    const part = svg.querySelector(".m");
    const target = part || svg;
    const kf = { easeEach };
    for (const p in frames) {
      kf[p] = { ...frames[p] };
      if (!part) { if ("x" in kf[p]) kf[p].x *= k || 1; if ("y" in kf[p]) kf[p].y *= k || 1; }
    }
    for (let r = 0; r < n; r++) {
      tl.to(target, { keyframes: kf, duration: dur, ease: "none", transformOrigin: origin }, at + r * dur);
    }
    // the site loops rise/flicker while hovered; here they stop after n cycles, back at rest
    if (n > 1) tl.set(target, { opacity: 1, x: 0, y: 0, scale: 1 }, at + n * dur);
    return at + n * dur;
  }

  window.IconFX = { draw, play, M };
})();
