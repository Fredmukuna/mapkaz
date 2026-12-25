/* Interactive two-link robot arm (analytic inverse kinematics).
   The arm reaches for the pointer; click toggles the gripper.
   With no pointer it traces a slow idle path, unless the visitor prefers reduced motion. */
(function () {
  const svg = document.getElementById("arm");
  if (!svg) return;

  const BASE = { x: 200, y: 430 };
  const L1 = 200, L2 = 170;
  const MM_PER_UNIT = 2;                     // drawing scale for the readout
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (id) => document.getElementById(id);
  const l1o = $("l1o"), l1i = $("l1i"), l2o = $("l2o"), l2i = $("l2i");
  const j0 = $("j0"), j1 = $("j1"), grip = $("grip"), f1 = $("f1"), f2 = $("f2");
  const target = $("target"), mark = $("angle-mark");
  const oT1 = $("o-t1"), oT2 = $("o-t2"), oR = $("o-r"), oG = $("o-g"), hint = $("arm-hint");

  let goal = { x: 470, y: 230 };   // where the arm wants to go
  let tip = { ...goal };           // smoothed tip position
  let gripClosed = false, gripAmt = 0;
  let pointerInside = false, lastMove = 0, t0 = performance.now();

  function setLine(el, a, b) {
    el.setAttribute("x1", a.x); el.setAttribute("y1", a.y);
    el.setAttribute("x2", b.x); el.setAttribute("y2", b.y);
  }

  function solve(p) {
    let dx = p.x - BASE.x, dy = p.y - BASE.y;
    let d = Math.hypot(dx, dy);
    const dMin = Math.abs(L1 - L2) + 2, dMax = L1 + L2 - 2;
    const dc = Math.min(dMax, Math.max(dMin, d));
    if (d > 0) { dx *= dc / d; dy *= dc / d; }
    const c2 = (dc * dc - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    const a2 = -Math.acos(Math.max(-1, Math.min(1, c2)));        // elbow up
    const a1 = Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(a2), L1 + L2 * Math.cos(a2));
    return { a1, a2, reach: dc };
  }

  function draw() {
    const { a1, a2, reach } = solve(tip);
    const elbow = { x: BASE.x + L1 * Math.cos(a1), y: BASE.y + L1 * Math.sin(a1) };
    const end = { x: elbow.x + L2 * Math.cos(a1 + a2), y: elbow.y + L2 * Math.sin(a1 + a2) };

    setLine(l1o, BASE, elbow); setLine(l1i, BASE, elbow);
    setLine(l2o, elbow, end);  setLine(l2i, elbow, end);
    j0.setAttribute("cx", BASE.x); j0.setAttribute("cy", BASE.y);
    j1.setAttribute("cx", elbow.x); j1.setAttribute("cy", elbow.y);

    const deg = ((a1 + a2) * 180) / Math.PI;
    grip.setAttribute("transform", `translate(${end.x} ${end.y}) rotate(${deg})`);
    const g = 7 * gripAmt;
    f1.setAttribute("transform", `translate(0 ${g})`);
    f2.setAttribute("transform", `translate(0 ${-g})`);

    // Shoulder angle mark: arc from horizontal to link 1, as on a drawing
    const r = 62, shoulderUp = -a1;                    // screen y is down, so flip for display
    const ax = BASE.x + r * Math.cos(a1), ay = BASE.y + r * Math.sin(a1);
    const large = Math.abs(shoulderUp) > Math.PI ? 1 : 0;
    const sweep = shoulderUp > 0 ? 0 : 1;
    const mid = a1 / 2;
    mark.innerHTML =
      `<path d="M${BASE.x} ${BASE.y} H${BASE.x + r + 26}" stroke="var(--ink-2)" stroke-width="1" stroke-dasharray="3 4"/>` +
      `<path d="M${BASE.x + r} ${BASE.y} A${r} ${r} 0 ${large} ${sweep} ${ax} ${ay}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>` +
      `<text x="${BASE.x + (r + 22) * Math.cos(mid)}" y="${BASE.y + (r + 22) * Math.sin(mid) + 4}" font-size="13" fill="var(--ink)" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-style="italic">θ1</text>`;

    const t1 = Math.round((shoulderUp * 180) / Math.PI);
    const t2 = Math.round((-a2 * 180) / Math.PI);
    oT1.textContent = `${t1}°`;
    oT2.textContent = `${t2}°`;
    oR.textContent = `${Math.round(reach * MM_PER_UNIT)} mm`;
  }

  function toSvg(e) {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }

  function aimAt(e) {
    const p = toSvg(e);
    goal = { x: p.x, y: Math.min(p.y, 470) };
    target.setAttribute("transform", `translate(${p.x} ${p.y})`);
    target.setAttribute("opacity", "1");
    lastMove = performance.now();
  }

  svg.addEventListener("pointermove", (e) => { pointerInside = true; aimAt(e); });
  svg.addEventListener("pointerdown", (e) => { pointerInside = true; aimAt(e); });
  svg.addEventListener("pointerleave", () => { pointerInside = false; target.setAttribute("opacity", "0"); });
  svg.addEventListener("click", () => {
    gripClosed = !gripClosed;
    oG.textContent = gripClosed ? "Closed" : "Open";
    hint.textContent = gripClosed ? "Gripper closed. Click again to release." : "Move your pointer over the drawing to drive the arm. Click to grip.";
    if (reduce) { gripAmt = gripClosed ? 1 : 0; draw(); }
  });

  // Keyboard: arrow keys nudge the target, space or enter toggles the gripper
  svg.setAttribute("tabindex", "0");
  svg.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 30 : 10;
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (moves[e.key]) {
      e.preventDefault();
      goal = { x: goal.x + moves[e.key][0], y: Math.min(goal.y + moves[e.key][1], 470) };
      lastMove = performance.now();
      if (reduce) { tip = { ...goal }; draw(); }
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault(); svg.dispatchEvent(new Event("click"));
    }
  });

  if (reduce) {
    // No animation loop: follow the pointer directly
    svg.addEventListener("pointermove", () => { tip = { ...goal }; draw(); });
    draw();
    return;
  }

  function frame(now) {
    const idle = !pointerInside && now - lastMove > 2500;
    if (idle) {
      const t = (now - t0) / 1000;
      goal = { x: 420 + 110 * Math.sin(t * 0.45), y: 250 + 70 * Math.sin(t * 0.9) };
    }
    const k = idle ? 0.05 : 0.16;
    tip.x += (goal.x - tip.x) * k;
    tip.y += (goal.y - tip.y) * k;
    gripAmt += ((gripClosed ? 1 : 0) - gripAmt) * 0.25;
    draw();
    requestAnimationFrame(frame);
  }
  draw();
  requestAnimationFrame(frame);
})();
