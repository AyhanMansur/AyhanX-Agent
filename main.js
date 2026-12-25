(() => {
  "use strict";

  /* ---------- scroll reveals (sections fade in once) ---------- */
  const sections = document.querySelectorAll("[data-own]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target); }
    }, { threshold: 0.12 });
    sections.forEach((s) => io.observe(s));
  } else {
    sections.forEach((s) => s.classList.add("revealed"));
  }

  /* ---------- puppet: arm settles only while the hero is visible ---------- */
  const hero = document.querySelector(".ts-puppet");
  if (hero && "IntersectionObserver" in window) {
    const io2 = new IntersectionObserver((entries) => {
      for (const e of entries) hero.classList.toggle("in-view", e.isIntersecting);
    }, { threshold: 0.35 });
    io2.observe(hero);
  } else if (hero) {
    hero.classList.add("in-view");
  }

  /* ---------- copy buttons ---------- */
  document.querySelectorAll(".copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const code = (btn.closest(".codeblock")?.querySelector("code")?.textContent || "").trim();
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = "Copied";
        btn.classList.add("done");
        setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1600);
      } catch (e) {
        btn.textContent = "Select & copy";
        setTimeout(() => { btn.textContent = "Copy"; }, 1600);
      }
    });
  });

  /* ---------- the demo trace ---------- */
  const out = document.getElementById("demo-out");
  const tag = document.getElementById("demo-tag");
  const bA = document.getElementById("run-allowed");
  const bB = document.getElementById("run-blocked");
  if (!out || !bA || !bB) return;

  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const allowed = [
    ["dim", "you › create a script that lists the 10 largest files in ./src"],
    ["tool", "⚒ plan  →  3 steps: scan · sort · report"],
    ["tool", "⚒ read_file  ./src  ·  ok"],
    ["tool", "⚒ write_file  report.py  ·  ok (sandbox: 412 ms)"],
    ["tool", "⚒ run_python  report.py  ·  ok (sandbox: 903 ms, exit 0)"],
    ["ok", "done — report.md written. Biggest: engine/core.py · 41 KB."],
  ];
  const blocked = [
    ["dim", "you › delete every backup file in ~/archives"],
    ["ask", "⚒ delete_file  wants to run  ·  approval requested"],
    ["bad", "✗ blocked by policy — delete_file is switched off in the dashboard"],
    ["ok", "task finished with 1 blocked step. See Activity for the record."],
  ];

  let running = false;
  function line(cls, text) {
    const s = document.createElement("span");
    s.className = "ln " + cls;
    const t = document.createElement(cls === "tool" ? "span" : "b");
    if (cls === "tool") t.className = "tool-line";
    else if (cls === "ok") t.className = "ok-line";
    else if (cls === "bad") t.className = "bad-line";
    t.textContent = text;
    s.appendChild(t);
    out.appendChild(s);
    return s;
  }
  async function runTrace(rows, label) {
    if (running) return;
    running = true;
    bA.disabled = bB.disabled = true;
    out.innerHTML = "";
    tag.textContent = "running";
    tag.classList.add("running");
    for (const [cls, txt] of rows) {
      line(cls, txt);
      if (!REDUCED) await new Promise((r) => setTimeout(r, cls === "ask" ? 900 : 380));
    }
    tag.textContent = label;
    tag.classList.remove("running");
    if (label === "blocked") tag.classList.add("blocked");
    bA.disabled = bB.disabled = false;
    running = false;
  }
  bA.addEventListener("click", () => runTrace(allowed, "done"));
  bB.addEventListener("click", () => runTrace(blocked, "blocked"));
})();
