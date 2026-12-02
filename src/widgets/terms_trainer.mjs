// Terms trainer: Flashcards, Name it, Tell them apart.
// Rendered by Jupyter Book 2's {anywidget} directive. The page passes JSON:
//   { cards: [{term, meaning, confuse, section}], pairs: [{a, b, difference, cues: [{text, answer}]}] }
// Everything runs in the reader's browser; nothing is sent anywhere.

const CSS = `
.tt { font: inherit; color: inherit; border: 1px solid rgba(127,127,127,.35); border-radius: 12px; padding: 16px; margin: 8px 0 16px; }
.tt * { box-sizing: border-box; }
.tt-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
.tt button { font: inherit; color: inherit; background: transparent; border: 1px solid rgba(127,127,127,.45); border-radius: 8px; padding: 6px 12px; cursor: pointer; }
.tt button:hover { border-color: #2a78d6; }
.tt button:focus-visible { outline: 2px solid #2a78d6; outline-offset: 2px; }
.tt-tabs button[aria-pressed="true"] { background: #2a78d6; border-color: #2a78d6; color: #fff; }
.tt-card { min-height: 150px; border-radius: 10px; padding: 18px; background: rgba(127,127,127,.08); display: flex; flex-direction: column; justify-content: center; gap: 10px; }
.tt-big { font-size: 1.25em; font-weight: 650; }
.tt-muted { opacity: .75; font-size: .92em; }
.tt-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 12px; }
.tt-opts { display: grid; gap: 8px; margin-top: 12px; }
.tt-opts button { text-align: left; padding: 10px 12px; }
.tt-ok { border-color: #0ca30c !important; background: rgba(12,163,12,.12) !important; }
.tt-bad { border-color: #d03b3b !important; background: rgba(208,59,59,.12) !important; }
.tt-fb { margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: rgba(127,127,127,.08); }
.tt-meta { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-size: .9em; opacity: .8; margin-bottom: 8px; }
.tt-pairs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; }
.tt-pairs button { font-size: .88em; padding: 4px 9px; }
.tt-pairs button[aria-pressed="true"] { border-color: #2a78d6; background: rgba(42,120,214,.14); }
.tt-cue { font-size: 1.12em; font-weight: 600; font-family: inherit; }
.tt-kbd { font-size: .82em; opacity: .7; }
.tt code { font-family: ui-monospace, Consolas, "Courier New", monospace; font-size: .92em; background: rgba(127,127,127,.16); padding: 1px 5px; border-radius: 4px; }
.tt .katex { font-size: 1.05em; }
`;

// Math: text in $...$ is typeset with KaTeX; `...` is shown as code. If KaTeX can't
// load (offline), math falls back to readable plain text.
const KATEX = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/";
let katex = null;
function loadKatex() {
  if (!document.querySelector('link[data-tt-katex]')) {     // @font-face must live in the page
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = KATEX + "katex.min.css"; l.dataset.ttKatex = "1";
    document.head.append(l);
  }
  const p = import(KATEX + "katex.mjs").then((m) => (katex = m.default || m)).catch(() => null);
  return Promise.race([p, new Promise((r) => setTimeout(r, 4000))]);
}
const plainMath = (t) => t.replace(/\\mathcal\{O\}/g, "O").replace(/\\mathrm\{([^}]*)\}/g, "$1")
  .replace(/\\log/g, "log").replace(/\\to/g, "→").replace(/\^2/g, "²").replace(/\^3/g, "³")
  .replace(/\^N/g, "ᴺ").replace(/[{}]/g, "");
function rich(s) {
  const frag = document.createDocumentFragment();
  for (const part of String(s).split(/(\$[^$]+\$|`[^`]+`)/)) {
    if (!part) continue;
    if (part[0] === "$" && part.length > 2) {
      const span = document.createElement("span");
      const tex = part.slice(1, -1);
      try { if (!katex) throw 0; katex.render(tex, span, { throwOnError: false }); }
      catch { span.textContent = plainMath(tex); }
      frag.append(span);
    } else if (part[0] === "`" && part.length > 2) {
      const c = document.createElement("code"); c.textContent = part.slice(1, -1); frag.append(c);
    } else frag.append(document.createTextNode(part));
  }
  return frag;
}

const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const strip = (s) => (s || "").replace(/\s*\([^)]*\)\s*$/, "").trim().toLowerCase();
const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : rich(k));
  return e;
};
const store = {
  get(k, d) { try { const v = localStorage.getItem("tt:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("tt:" + k, JSON.stringify(v)); } catch { /* private mode etc. */ } },
};

export default {
  async render({ model, el }) {
    await loadKatex();
    const cards = model.get("cards") || [];
    const pairs = model.get("pairs") || [];
    const key = model.get("id") || "terms";
    const byName = new Map(cards.map((c) => [strip(c.term), c]));
    const pairFor = (x, y) => pairs.find((p) => (strip(p.a) === strip(x) && strip(p.b) === strip(y)) || (strip(p.a) === strip(y) && strip(p.b) === strip(x)));

    // neighbours of a card: pair partners + names in its "don't confuse with"
    const neighbours = (c) => {
      const out = new Set();
      for (const p of pairs) {
        if (strip(p.a) === strip(c.term) && byName.has(strip(p.b))) out.add(byName.get(strip(p.b)));
        if (strip(p.b) === strip(c.term) && byName.has(strip(p.a))) out.add(byName.get(strip(p.a)));
      }
      for (const part of (c.confuse || "").split(";")) {
        const n = byName.get(strip(part)); if (n && n !== c) out.add(n);
      }
      return [...out];
    };

    const style = h("style", {}, CSS);
    const root = h("div", { class: "tt" });
    const live = h("div", { "aria-live": "polite", class: "tt-body" });
    const modes = [["cards", "Flashcards"], ["name", "Name it"], ["apart", "Tell them apart"]];
    let mode = store.get(key + ":mode", "cards");
    const tabs = h("div", { class: "tt-tabs", role: "group", "aria-label": "Practice mode" });
    const tabBtns = modes.map(([m, label]) => h("button", { type: "button", "aria-pressed": String(m === mode), onclick: () => { mode = m; store.set(key + ":mode", m); tabBtns.forEach((b, i) => b.setAttribute("aria-pressed", String(modes[i][0] === m))); show(); } }, label));
    tabs.append(...tabBtns);
    root.append(tabs, live);
    el.append(h("link", { rel: "stylesheet", href: KATEX + "katex.min.css" }), style, root);
    let onKey = null;
    root.tabIndex = -1;
    root.addEventListener("keydown", (e) => { if (onKey && !e.ctrlKey && !e.metaKey && !e.altKey) onKey(e); });

    function show() { live.replaceChildren(); onKey = null; ({ cards: flashcards, name: nameIt, apart: tellApart })[mode](); }

    // ---------------------------------------------------------- Flashcards
    function flashcards() {
      let reverse = false, queue = shuffle(cards), known = 0, flipped = false;
      const meta = h("div", { class: "tt-meta" });
      const card = h("div", { class: "tt-card" });
      const row = h("div", { class: "tt-row" });
      const dir = h("button", { type: "button", onclick: () => { reverse = !reverse; flipped = false; draw(); } });
      live.append(h("p", { class: "tt-muted" }, "Say the answer out loud, then flip. Cards you mark ", h("b", {}, "Again"), " come back later."), meta, card, row);
      function draw() {
        dir.textContent = reverse ? "Direction: meaning → term" : "Direction: term → meaning";
        if (!queue.length) {
          meta.replaceChildren();
          card.replaceChildren(h("div", { class: "tt-big" }, `All ${cards.length} cards done.`), h("div", { class: "tt-muted" }, "Try Name it next, or go again in the other direction."));
          row.replaceChildren(h("button", { type: "button", onclick: () => { queue = shuffle(cards); known = 0; draw(); } }, "Start over"), dir);
          onKey = null; return;
        }
        const c = queue[0];
        meta.replaceChildren(h("span", {}, `${queue.length} to go · ${known} known`), h("span", {}, c.section || ""));
        const front = reverse ? c.meaning : c.term;
        const back = reverse ? c.term : c.meaning;
        card.replaceChildren(h("div", { class: reverse ? "" : "tt-big" }, front));
        if (flipped) {
          card.append(h("div", { class: reverse ? "tt-big" : "" }, back));
          if (c.confuse) card.append(h("div", { class: "tt-muted" }, "Don't confuse with: " + c.confuse));
          row.replaceChildren(
            h("button", { type: "button", onclick: got }, "Got it ✓"),
            h("button", { type: "button", onclick: again }, "Again ↺"),
            h("span", { class: "tt-kbd" }, "keys: G got it · A again"));
        } else {
          row.replaceChildren(h("button", { type: "button", onclick: flip }, "Flip"), dir, h("span", { class: "tt-kbd" }, "key: Space"));
        }
        onKey = (e) => {
          if (e.key === " " && !flipped) { e.preventDefault(); flip(); }
          else if (flipped && (e.key === "g" || e.key === "G")) got();
          else if (flipped && (e.key === "a" || e.key === "A")) again();
        };
      }
      function flip() { flipped = true; draw(); }
      function got() { queue.shift(); known++; flipped = false; draw(); }
      function again() { const c = queue.shift(); queue.splice(Math.min(queue.length, 3 + Math.floor(Math.random() * 3)), 0, c); flipped = false; draw(); }
      draw();
    }

    // ---------------------------------------------------------- Name it
    function nameIt() {
      const ROUND = Math.min(10, cards.length);
      let qs = shuffle(cards).slice(0, ROUND), i = 0, score = 0, missed = [];
      const meta = h("div", { class: "tt-meta" });
      const box = h("div");
      live.append(h("p", { class: "tt-muted" }, "Which term matches the meaning? The wrong options include terms that are easy to mix up with the right one."), meta, box);
      function options(c) {
        const pool = [];
        for (const n of shuffle(neighbours(c))) if (pool.length < 2) pool.push(n);
        for (const n of shuffle(cards.filter((x) => x !== c && x.section === c.section))) if (pool.length < 3 && !pool.includes(n)) pool.push(n);
        for (const n of shuffle(cards.filter((x) => x !== c))) if (pool.length < 3 && !pool.includes(n)) pool.push(n);
        return shuffle([c, ...pool]);
      }
      function draw() {
        if (i >= qs.length) {
          meta.replaceChildren();
          box.replaceChildren(h("div", { class: "tt-card" }, h("div", { class: "tt-big" }, `${score} of ${qs.length}`),
            missed.length ? h("div", {}, "To review: " + missed.map((c) => c.term).join(" · ")) : h("div", {}, "None missed. Nice work.")));
          const again = h("div", { class: "tt-row" }, h("button", { type: "button", onclick: () => { qs = shuffle(cards).slice(0, ROUND); i = 0; score = 0; missed = []; draw(); } }, "New round"));
          if (missed.length) again.append(h("button", { type: "button", onclick: () => { qs = shuffle(missed); i = 0; score = 0; missed = []; draw(); } }, "Practice the missed ones"));
          box.append(again); onKey = null; return;
        }
        const c = qs[i];
        meta.replaceChildren(h("span", {}, `Question ${i + 1} of ${qs.length}`), h("span", {}, `Score ${score}`));
        const opts = options(c);
        const btns = opts.map((o, k) => h("button", { type: "button", onclick: () => answer(o, k) }, `${k + 1}. ${o.term}`));
        const fb = h("div");
        box.replaceChildren(h("div", { class: "tt-card" }, h("div", {}, c.meaning)), h("div", { class: "tt-opts" }, btns), fb, h("div", { class: "tt-kbd" }, "keys: 1–4"));
        let done = false;
        function answer(o, k) {
          if (done) return; done = true;
          const right = o === c;
          if (right) score++; else missed.push(c);
          btns.forEach((b, j) => { if (opts[j] === c) b.classList.add("tt-ok"); if (j === k && !right) b.classList.add("tt-bad"); b.disabled = true; });
          const p = right ? null : pairFor(o.term, c.term);
          fb.replaceChildren(h("div", { class: "tt-fb" },
            h("b", {}, right ? "✓ Correct." : `✗ That's ${o.term}: ${o.meaning}`),
            p ? h("div", {}, h("b", {}, "The difference: "), p.difference) : null,
            !right && !p && c.confuse ? h("div", { class: "tt-muted" }, `${c.term}: don't confuse with ${c.confuse}`) : null),
            h("div", { class: "tt-row" }, h("button", { type: "button", onclick: next }, "Next →"), h("span", { class: "tt-kbd" }, "key: Enter")));
          onKey = (e) => { if (e.key === "Enter") next(); };
        }
        function next() { i++; draw(); }
        onKey = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= opts.length) answer(opts[n - 1], n - 1); };
      }
      draw();
    }

    // ---------------------------------------------------------- Tell them apart
    function tellApart() {
      if (!pairs.length) { live.append(h("p", {}, "No pairs for this unit yet.")); return; }
      let pick = -1; // -1 = mix of all pairs
      const chooser = h("div", { class: "tt-pairs", role: "group", "aria-label": "Choose a pair" });
      const meta = h("div", { class: "tt-meta" });
      const box = h("div");
      live.append(h("p", { class: "tt-muted" }, "Each statement fits one of two easily confused terms. Pick the one it describes."), chooser, meta, box);
      const choices = [["Mix of all", -1], ...pairs.map((p, k) => [`${p.a} vs ${p.b}`, k])];
      const cbtns = choices.map(([label, k]) => h("button", { type: "button", "aria-pressed": String(k === pick), onclick: () => { pick = k; cbtns.forEach((b, j) => b.setAttribute("aria-pressed", String(choices[j][1] === k))); start(); } }, label));
      chooser.append(...cbtns);
      let qs, i, score;
      function start() {
        const src = pick === -1 ? pairs : [pairs[pick]];
        qs = shuffle(src.flatMap((p) => p.cues.map((q) => ({ p, q }))));
        if (pick === -1) qs = qs.slice(0, 12);
        i = 0; score = 0; draw();
      }
      function draw() {
        if (i >= qs.length) {
          meta.replaceChildren();
          box.replaceChildren(h("div", { class: "tt-card" }, h("div", { class: "tt-big" }, `${score} of ${qs.length}`), h("div", {}, "Pick another pair above, or run the mix again.")),
            h("div", { class: "tt-row" }, h("button", { type: "button", onclick: start }, "Again")));
          onKey = null; return;
        }
        const { p, q } = qs[i];
        meta.replaceChildren(h("span", {}, `${i + 1} of ${qs.length}`), h("span", {}, `Score ${score}`));
        const sides = [["a", p.a], ["b", p.b]];
        const btns = sides.map(([s, label], k) => h("button", { type: "button", onclick: () => answer(s, k) }, `${k ? "B" : "A"}. ${label}`));
        const fb = h("div");
        box.replaceChildren(h("div", { class: "tt-card" }, h("div", { class: "tt-cue" }, q.text)), h("div", { class: "tt-opts" }, btns), fb, h("div", { class: "tt-kbd" }, "keys: A or B"));
        let done = false;
        function answer(s, k) {
          if (done) return; done = true;
          const right = s === q.answer;
          if (right) score++;
          btns.forEach((b, j) => { if (sides[j][0] === q.answer) b.classList.add("tt-ok"); if (j === k && !right) b.classList.add("tt-bad"); b.disabled = true; });
          fb.replaceChildren(h("div", { class: "tt-fb" }, h("b", {}, right ? "✓ Correct." : `✗ It's ${q.answer === "a" ? p.a : p.b}.`), h("div", {}, h("b", {}, "The difference: "), p.difference)),
            h("div", { class: "tt-row" }, h("button", { type: "button", onclick: () => { i++; draw(); } }, "Next →"), h("span", { class: "tt-kbd" }, "key: Enter")));
          onKey = (e) => { if (e.key === "Enter") { i++; draw(); } };
        }
        onKey = (e) => { if (e.key === "a" || e.key === "A") answer("a", 0); else if (e.key === "b" || e.key === "B") answer("b", 1); };
      }
      start();
    }

    show();
  },
};
