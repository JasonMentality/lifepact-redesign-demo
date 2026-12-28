(() => {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const START = "#demo-assessment", R = "img/";
  const GO = '<svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  const I = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', heart: '<path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>', leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14zM5 19l7-7"/>',
    moon: '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>', focus: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
  };
  const OBJ = { hormone: R + "svc-hormone.jpg", peptide: R + "swim.jpg", labs: R + "bloodwork.jpg", nmn: R + "nmn-stone.jpg", sleep: R + "skin.jpg" };
  const obj = (k) => `<span class="obj photo"><img src="${OBJ[k]}" alt="" loading="lazy"></span>`;
  const PROJ = `<a class="tile proj pep" href="peptides.html"><span><span class="k">Featured peptides</span>Peptide therapy that works as hard as <b>you do</b><small>Support fat loss, improve sleep, strengthen immunity and accelerate recovery.</small></span>${GO}</a>`;
  const WL = "weight-loss.html", HO = "hormones.html", PE = "peptides.html", LA = "labs.html", NM = "supplements.html";
  const GOALS = {
    all: { big: [["Lose", "weight", "GLP-1 medications and metabolic support", R + "jog.jpg", WL], ["Balance your", "hormones", "TRT for men, HRT for women", R + "kitchen.jpg", HO]],
           small: [["Get more", "energy", "hormone", HO], ["Recover", "faster", "peptide", PE], ["Know your", "numbers", "labs", LA], ["Age", "well", "nmn", NM]] },
    men: { big: [["Optimize", "testosterone", "TRT guided by your labs", R + "man-walk.jpg", HO], ["Lose", "weight", "GLP-1 medications and metabolic support", R + "gym.jpg", WL]],
           small: [["Sharpen energy and", "focus", "hormone", HO], ["Recover and", "perform", "peptide", PE], ["Know your", "numbers", "labs", LA], ["Age", "well", "nmn", NM]] },
    women: { big: [["Balance your", "hormones", "HRT guided by your labs", R + "face.jpg", HO], ["Lose", "weight", "GLP-1 medications and metabolic support", R + "jog.jpg", WL]],
             small: [["Get more", "energy", "hormone", HO], ["Sleep", "better", "sleep", HO], ["Know your", "numbers", "labs", LA], ["Age", "well", "nmn", NM]] },
  };
  const grid = $("#goalGrid");
  if (grid) {
    const render = (a) => {
      const g = GOALS[a];
      grid.innerHTML =
        g.big.map(([l, b, s, img, to]) => `<a class="tile big" href="${to}"><img src="${img}" alt="" loading="lazy"><span>${l} <b>${b}</b><small>${s}</small></span>${GO}</a>`).join("") +
        PROJ +
        g.small.map(([l, b, k, to]) => `<a class="tile sm" href="${to}"><span>${l} <b>${b}</b></span>${obj(k)}${GO}</a>`).join("");
    };
    $$(".goals-head .seg button").forEach((b) => b.addEventListener("click", () => {
      $$(".goals-head .seg button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      render(b.dataset.a);
    }));
    render(grid.dataset.a || "all");
  }

  const hIn = $("#hIn"), wIn = $("#wIn");
  if (hIn && wIn) {
    const bmi = () => {
      const h = +hIn.value, w = +wIn.value, v = (703 * w) / (h * h);
      $("#hOut").textContent = `${Math.floor(h / 12)}'${h % 12}"`;
      $("#wOut").textContent = `${w} lb`;
      $("#bmiVal").textContent = v.toFixed(1);
      $("#bmiCat").textContent = v < 18.5 ? "Underweight" : v < 25 ? "Healthy range" : v < 30 ? "Overweight" : "Obesity range";
      $("#bmiPin").style.left = Math.max(0, Math.min(100, ((v - 15) / 25) * 100)) + "%"; // scale runs 15 to 40
    };
    hIn.addEventListener("input", bmi); wIn.addEventListener("input", bmi); bmi();
  }

  $$("#range .seg button").forEach((b) => b.addEventListener("click", () => {
    $$("#range .seg button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const opt = b.dataset.r === "opt";
    $("#range").classList.toggle("opt", opt);
    $("#verdict").textContent = opt ? "Outside the optimal zone. Worth a closer look." : "Inside the standard range. “You're fine.”";
  }));

  // rotating top bar
  const bar = $(".announce .rot");
  if (bar) {
    const msgs = ["Start with a free online assessment, reviewed by a licensed provider.", "HSA and FSA cards accepted.", "LegitScript Certified. Care led by licensed providers."];
    let n = 0;
    setInterval(() => { bar.style.opacity = 0; setTimeout(() => { n = (n + 1) % msgs.length; bar.textContent = msgs[n]; bar.style.opacity = 1; }, 350); }, 4500);
  }

  // sections fade in as they scroll into view
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.06 });
    $$("section > .wrap, .trust").forEach((el) => { el.classList.add("rv"); io.observe(el); });
    setTimeout(() => $$(".rv").forEach((el) => el.classList.add("in")), 2500); // never leave anything hidden
  }

  // rails that overflow slide by themselves until someone touches them
  if (!calm) $$(".rail").forEach((r) => {
    let hold = false;
    ["pointerdown", "pointerenter", "touchstart", "wheel"].forEach((ev) => r.addEventListener(ev, () => { hold = true; }, { passive: true }));
    setInterval(() => {
      if (hold || r.scrollWidth <= r.clientWidth + 10) return;
      const step = (r.firstElementChild?.getBoundingClientRect().width || 280) + 14;
      const end = r.scrollLeft + r.clientWidth >= r.scrollWidth - 10;
      r.scrollTo({ left: end ? 0 : r.scrollLeft + step, behavior: "smooth" });
    }, 4500);
  });

  // header: clear over the hero, solid once the page scrolls or the phone menu opens
  const hd = $("header.over");
  if (hd) {
    const set = () => hd.classList.toggle("solid", scrollY > 30 || !!$(".menu[open]"));
    addEventListener("scroll", set, { passive: true }); $(".menu")?.addEventListener("toggle", set); set();
  }

  // "it is all connected": hover or tap a circle
  const CONN = {
    hormones: ["Hormones", "Hormones carry signals for energy, mood, sleep and strength. Our labs read them alongside everything else, not on their own."],
    metabolism: ["Metabolism", "How your body turns food into energy. It is shaped by your hormones and blood sugar, not by calories alone."],
    inflammation: ["Inflammation", "Inflammation markers add context that a standard panel can miss. We read them next to your hormones and metabolic markers."],
    sugar: ["Blood sugar", "Blood sugar and insulin markers show how your body handles energy, which ties back to weight, hormones and recovery."],
  };
  $$(".venn button").forEach((b) => {
    const on = () => { $$(".venn button").forEach((x) => x.setAttribute("aria-pressed", x === b)); $("#connT").textContent = CONN[b.dataset.k][0]; $("#connP").textContent = CONN[b.dataset.k][1]; };
    ["click", "mouseenter", "focus"].forEach((ev) => b.addEventListener(ev, on));
  });

  // footer sign-up is a placeholder: nothing is sent
  $$(".sform").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault(); f.querySelector(".note").textContent = "Thanks. This is a draft, so nothing was sent or saved."; }));

  $$("video[autoplay]").forEach((v) => { v.muted = true; v.play().catch(() => {}); });

  $$(".planopt").forEach((b) => b.addEventListener("click", () => $$(".planopt").forEach((x) => x.setAttribute("aria-checked", x === b))));
})();

(() => {
  // product page: pick an option, the two prices follow
  const box = document.querySelector(".sizes2[role=radiogroup]");
  if (box) box.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    box.querySelectorAll("button").forEach((x) => x.setAttribute("aria-checked", x === b));
    [["mp", "m"], ["tp", "t"], ["np", "n"]].forEach(([k, d]) => { const el = document.querySelector(`[data-${k}]`); if (el) el.textContent = b.dataset[d]; });
    const p = document.querySelector(".pbox .pm b"); p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump");
  });
  // moving backgrounds: play only while on screen, never when the visitor asked for less motion
  const vids = [...document.querySelectorAll(".vid")];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) vids.forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
  else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { rootMargin: "120px" });
    vids.forEach((v) => { v.muted = true; io.observe(v); });
  }
  // the pack leans gently toward the pointer
  const st = document.querySelector("[data-tilt]");
  if (st && matchMedia("(hover:hover) and (prefers-reduced-motion: no-preference)").matches) {
    const s = st.querySelector(".stage");
    s.style.transition = "transform .5s ease-out"; s.style.willChange = "transform";
    st.addEventListener("pointermove", (e) => { const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; s.style.transform = `scale(1.05) translate(${x * -14}px, ${y * -14}px)`; });
    st.addEventListener("pointerleave", () => { s.style.transform = ""; });
  }
})();

// phone menu: closes on a tap outside, on Escape and after picking a page
if (!window.__lpMenu) {
  window.__lpMenu = true;
  const shut = (keep) => document.querySelectorAll(".hb-menu[open]").forEach((d) => { if (d !== keep) d.open = false; });
  document.addEventListener("click", (e) => shut(e.target.closest(".hb-sheet a") ? null : e.target.closest(".hb-menu")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const s = document.querySelector(".hb-menu[open] summary"); shut(); s && s.focus(); } });
}

(() => {
  // patient reviews: a new one every 3 seconds; waits while the pointer or keyboard focus is on it
  document.querySelectorAll("[data-rv]").forEach((box) => {
    const figs = [...box.querySelectorAll(".rv-s figure")], dots = [...box.querySelectorAll(".rv-dots button")], n = box.querySelector(".rv-n");
    if (figs.length < 2) return;
    let i = 0, hold = false, t;
    const show = (k) => {
      i = (k + figs.length) % figs.length;
      figs.forEach((f, j) => { f.classList.toggle("on", j === i); j === i ? f.removeAttribute("aria-hidden") : f.setAttribute("aria-hidden", "true"); });
      dots.forEach((d, j) => d.classList.toggle("on", j === i));
      if (n) n.textContent = (i + 1) + " / " + figs.length;
    };
    const start = () => { clearInterval(t); t = setInterval(() => { if (!hold && !document.hidden) show(i + 1); }, 3000); };
    dots.forEach((d, j) => d.addEventListener("click", () => { show(j); start(); }));
    const p = box.querySelector("[data-rv-prev]"), x = box.querySelector("[data-rv-next]");
    if (p) p.addEventListener("click", () => { show(i - 1); start(); });
    if (x) x.addEventListener("click", () => { show(i + 1); start(); });
    box.addEventListener("pointerenter", () => { hold = true; }); box.addEventListener("pointerleave", () => { hold = false; });
    box.addEventListener("focusin", () => { hold = true; }); box.addEventListener("focusout", () => { hold = false; });
    start();
  });
})();

// NMN Elite page: photo gallery, supply picker, sticky buy bar
(() => {
  const root = document.querySelector(".nm"); if (!root) return;
  const main = root.querySelector("#nmMain"), thumbs = [...root.querySelectorAll(".nm-gal .thumbs button")];
  thumbs.forEach((t) => t.addEventListener("click", () => {
    thumbs.forEach((x) => x.setAttribute("aria-pressed", x === t));
    main.src = t.dataset.src; main.alt = t.dataset.alt; main.style.objectPosition = t.dataset.pos;
  }));
  const packs = [...root.querySelectorAll(".nm-pack")];
  const pick = (b) => {
    packs.forEach((x) => x.setAttribute("aria-checked", x === b));
    root.querySelectorAll("[data-nm-price]").forEach((e) => { e.textContent = b.dataset.p; });
    root.querySelectorAll("[data-nm-count]").forEach((e) => { e.textContent = b.dataset.n + (b.dataset.n === "1" ? " bottle" : " bottles"); });
  };
  packs.forEach((b, i) => {
    b.addEventListener("click", () => pick(b));
    b.addEventListener("keydown", (e) => { const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); const n = packs[(i + d + packs.length) % packs.length]; n.focus(); pick(n); });
  });
  const bar = root.querySelector("#nmBar"), go = root.querySelector("#nmGo"), end = root.querySelector(".nm-end");
  if (bar && go && "IntersectionObserver" in window) {
    bar.hidden = false; let goSeen = true, endSeen = false;
    const set = () => bar.classList.toggle("on", !goSeen && !endSeen && scrollY > 300);
    new IntersectionObserver((es) => { goSeen = es[0].isIntersecting; set(); }).observe(go);
    if (end) new IntersectionObserver((es) => { endSeen = es[0].isIntersecting; set(); }).observe(end);
  }
})();
