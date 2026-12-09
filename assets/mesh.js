// SYNTRAF : fig. 1, le maillage de mesure « en direct ». Cinq sondes en maillage complet (10 liens) : des paquets
// circulent sans hâte dans les deux sens, les délais bougent un peu, et de temps en temps un lien se dégrade (délai, puis perte),
// déclenche une alerte et revient à la normale. Purement décoratif ; figé si le système demande moins
// d'animations, en pause hors de l'écran. Sans JavaScript, le maillage statique de index.html reste affiché.
(function () {
  "use strict";
  var svg = document.querySelector("svg.mesh");
  if (!svg || !window.requestAnimationFrame) return;
  var NS = "http://www.w3.org/2000/svg";
  var reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var statusEl = document.querySelector(".mesh-status");

  // Quatre sondes autour, une à l'intérieur (hors du croisement des diagonales) : un maillage complet qui
  // ressemble à une carte de sites, sans dessiner d'étoile
  var NODES = [
    { id: "A", x: 40, y: 60 }, { id: "B", x: 230, y: 25 }, { id: "C", x: 330, y: 150 },
    { id: "D", x: 90, y: 200 }, { id: "E", x: 185, y: 150 }
  ];
  var PINNED = ["AB", "BC", "CD"];  // délais toujours affichés, peu nombreux et bien séparés
  var GX = 0, GY = 0;
  NODES.forEach(function (n) { GX += n.x / NODES.length; GY += n.y / NODES.length; });
  var TXT = {
    fr: { ok: "{n} liens, {d} sens mesurés · tout est normal", rise: "{l} · délai {v} (habituel {u})",
          loss: "{l} · perte {v} (habituelle {u})", back: "{l} · rétabli" },
    en: { ok: "{n} links, {d} directions measured · all normal", rise: "{l} · delay {v} (usually {u})",
          loss: "{l} · loss {v} (usually {u})", back: "{l} · back to normal" }
  };

  function lang() { return document.documentElement.lang === "en" ? "en" : "fr"; }
  function ms(v) { return Math.round(v) + " ms"; }
  function pct(v) { var s = v.toFixed(1); return lang() === "fr" ? s.replace(".", ",") + " %" : s + "%"; }
  function fill(s, o) { Object.keys(o).forEach(function (k) { s = s.split("{" + k + "}").join(o[k]); }); return s; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function jitter(k) { return (Math.random() + Math.random() + Math.random() - 1.5) * k; }
  function make(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    parent.appendChild(e);
    return e;
  }

  // ---------- construction : on remplace le maillage statique, en gardant le <title> ----------
  Array.prototype.slice.call(svg.childNodes).forEach(function (n) {
    if (n.nodeName.toLowerCase() !== "title") svg.removeChild(n);
  });
  if (!reduce) svg.classList.add("anim");
  var gLinks = make("g", {}, svg), gPk = make("g", {}, svg), gNodes = make("g", {}, svg),
      gLbl = make("g", {}, svg), gHit = make("g", {}, svg);

  var nodes = NODES.map(function (n, i) {
    var g = make("g", { "class": "node", transform: "translate(" + n.x + " " + n.y + ")" }, gNodes);
    var inner = make("g", { "class": "node-in" }, g);
    inner.style.animationDelay = (i * 110) + "ms";
    make("circle", { "class": "ring", r: 9 }, inner);
    make("circle", { "class": "core", r: 9 }, inner);
    make("text", { "class": "nid" }, inner).textContent = n.id;
    return { id: n.id, x: n.x, y: n.y, g: g };
  });

  // Étiquette au milieu du lien, décalée de 10 px vers l'extérieur (perpendiculairement au lien)
  function labelAt(a, b) {
    var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, len = Math.hypot(b.x - a.x, b.y - a.y);
    var nx = -(b.y - a.y) / len, ny = (b.x - a.x) / len;
    if (nx * (mx - GX) + ny * (my - GY) < 0) { nx = -nx; ny = -ny; }
    if (Math.abs(mx - GX) + Math.abs(my - GY) < 12) { nx = 0; ny = -1; }  // diagonale qui passe au centre
    return { "class": "lbl", x: (mx + nx * 10).toFixed(1), y: (my + ny * 10 + 3.5).toFixed(1) };
  }

  var links = [];
  function addLink(a, b) {
    var len = Math.hypot(b.x - a.x, b.y - a.y), d = "M" + a.x + " " + a.y + " L" + b.x + " " + b.y;
    var L = {
      a: a, b: b, key: a.id + b.id, name: a.id + " ⇄ " + b.id, len: len,
      base: Math.round(3 + len / 16), extra: 0, lat: 0, loss: 0, state: "", hover: false,
      pinned: PINNED.indexOf(a.id + b.id) >= 0,
      path: make("path", { "class": "link", d: d }, gLinks),
      hit: make("path", { "class": "hit", d: d }, gHit),
      label: make("text", labelAt(a, b), gLbl),
      next: [rand(1400, 15000), rand(1400, 15000)]
    };
    L.lat = L.base;
    L.hit.addEventListener("pointerenter", function () { L.hover = true; paint(L); });
    L.hit.addEventListener("pointerleave", function () { L.hover = false; paint(L); });
    links.push(L);
  }
  for (var i = 0; i < nodes.length; i++) for (var j = i + 1; j < nodes.length; j++) addLink(nodes[i], nodes[j]);

  var labelsOn = reduce;
  function paint(L) {
    L.path.setAttribute("class", "link" + (L.state ? " " + L.state : "") + (L.hover ? " hl" : ""));
    var show = labelsOn && (L.pinned || L.hover || L.state);
    L.label.setAttribute("class", "lbl" + (show ? " on" : "") + (L.state ? " " + L.state : ""));
    L.label.textContent = L.loss > 0 ? ms(L.lat) + " · " + pct(L.loss) : ms(L.lat);
  }

  // ---------- état sous la figure ----------
  var inc = null;
  function status() {
    if (!statusEl) return;
    var T = TXT[lang()], s, cls;
    if (inc && inc.phase === "warn") {
      s = "▲ " + fill(T.rise, { l: inc.L.name, v: ms(inc.L.lat), u: ms(inc.L.base) }); cls = "warn";
    } else if (inc && inc.phase === "bad") {
      s = "▲ " + fill(T.loss, { l: inc.L.name, v: pct(inc.L.loss), u: pct(0) }); cls = "bad";
    } else if (inc && inc.phase === "back") {
      s = "✓ " + fill(T.back, { l: inc.L.name }); cls = "back";
    } else {
      s = fill(T.ok, { n: links.length, d: links.length * 2 }); cls = "ok";
    }
    statusEl.textContent = s;
    statusEl.className = "mesh-status " + cls;
  }

  // Nouvelles mesures : délai autour de la valeur habituelle, perte pendant un incident
  function tick() {
    links.forEach(function (L) {
      L.lat = Math.max(1, L.base + L.extra + jitter(0.3 + L.base * 0.04 + L.extra * 0.1));
      L.loss = L.state === "bad" ? rand(1.8, 5.5) : 0;
      paint(L);
    });
    status();
  }

  if (reduce) { tick(); return; }  // figé : maillage, délais et état, sans mouvement

  links.forEach(paint);
  status();

  // ---------- animation ----------
  var clock = 0, packets = [], nextTick = 0, nextInc = 9000, lastKey = "";

  function intro() {
    svg.classList.add("go");
    links.forEach(function (L) {
      L.path.style.strokeDasharray = L.len;
      L.path.style.strokeDashoffset = L.len;
    });
    svg.getBoundingClientRect();  // fixe l'état de départ avant la transition
    links.forEach(function (L, k) {
      L.path.style.transition = "stroke-dashoffset 0.8s cubic-bezier(.2,.8,.2,1) " + (350 + k * 70) + "ms, stroke 0.8s, stroke-width 0.6s";
      L.path.style.strokeDashoffset = 0;
    });
  }

  function spawn(L, back) {
    var from = back ? L.b : L.a, to = back ? L.a : L.b;
    packets.push({
      c: make("circle", { "class": "pkt", r: 2.5, cx: from.x, cy: from.y }, gPk),
      from: from, to: to, t0: clock,
      dur: 1100 + L.len * 5 + L.extra * 30,
      lostAt: L.state === "bad" && Math.random() < 0.45 ? rand(0.35, 0.75) : 2,
      dead: 0
    });
  }

  function hot(L, on) {
    [L.a, L.b].forEach(function (n) { n.g.classList.toggle("hot", on); });
  }

  function incidents() {
    if (!inc && clock >= nextInc) {
      var pool = links.filter(function (L) { return L.key !== lastKey; });
      inc = { L: pool[Math.floor(Math.random() * pool.length)], t0: clock, phase: "" };
      lastKey = inc.L.key;
    }
    if (!inc) return;
    var t = clock - inc.t0, L = inc.L;
    var phase = t < 2200 ? "warn" : t < 6200 ? "bad" : t < 7800 ? "back" : "end";
    if (phase === inc.phase) return;
    inc.phase = phase;
    if (phase === "end") {
      L.state = ""; L.extra = 0; hot(L, false);
      inc = null; nextInc = clock + rand(15000, 25000);
    } else {
      L.state = phase;
      L.extra = phase === "warn" ? L.base * 1.4 + 6 : phase === "bad" ? L.base * 2.2 + 10 : 0;
      hot(L, phase === "bad");
      if (phase === "bad") L.next = [clock + rand(0, 400), clock + rand(500, 1000)];
    }
    tick();
  }

  function step() {
    links.forEach(function (L) {
      for (var d = 0; d < 2; d++) {
        // trafic clairsemé ; seul le lien en panne envoie souvent, pour qu'on voie les paquets se perdre
        if (clock >= L.next[d]) { spawn(L, d === 1); L.next[d] = clock + (L.state === "bad" ? rand(1300, 2300) : rand(9000, 17000)); }
      }
    });
    packets = packets.filter(function (p) {
      if (p.dead) {  // paquet perdu : il grossit, rougit et s'efface
        var k = (clock - p.dead) / 350;
        if (k >= 1) { p.c.remove(); return false; }
        p.c.setAttribute("r", 2.5 + k * 4);
        p.c.setAttribute("opacity", 1 - k);
        return true;
      }
      var u = (clock - p.t0) / p.dur;
      if (u >= p.lostAt) { p.dead = clock; p.c.setAttribute("class", "pkt lost"); return true; }
      if (u >= 1) { p.c.remove(); return false; }
      p.c.setAttribute("cx", p.from.x + (p.to.x - p.from.x) * u);
      p.c.setAttribute("cy", p.from.y + (p.to.y - p.from.y) * u);
      return true;
    });
  }

  var last = 0, raf = 0, visible = false, started = false;
  function frame(now) {
    raf = 0;
    clock += last ? Math.min(now - last, 50) : 16;  // horloge propre : rien ne saute au retour d'un onglet
    last = now;
    if (clock > 1400) {
      if (!labelsOn) { labelsOn = true; links.forEach(paint); }
      step();
      incidents();
      if (clock >= nextTick) { tick(); nextTick = clock + 3000; }
    }
    if (visible) raf = requestAnimationFrame(frame);
  }
  function run(on) {
    visible = on;
    if (on && !started) { started = true; intro(); }
    if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); }
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { run(es[0].isIntersecting); }).observe(svg);
  } else {
    run(true);
  }

  // Changement de langue : l'état et les pourcentages suivent tout de suite
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-lang]")) setTimeout(function () { links.forEach(paint); status(); }, 0);
  });
})();
