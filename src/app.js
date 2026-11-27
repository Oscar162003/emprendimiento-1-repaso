/* App de estudio — Emprendimiento I (UTEC) */
(function () {
  const W = CURSO.semanas;
  const byId = Object.fromEntries(W.map(w => [w.id, w]));
  const $ = (s, r = document) => r.querySelector(s);
  const app = $("#app");
  const LETTERS = "ABCDEF";

  /* ---------- progreso (localStorage con respaldo en memoria) ---------- */
  const KEY = "emp1-progreso-v1";
  let mem = {};
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return mem; } }
  function save(p) { mem = p; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function wp(id) { const p = load(); return p[id] || { best: null, known: [], wrong: [] }; }
  function setWp(id, data) { const p = load(); p[id] = Object.assign(wp(id), data); save(p); }

  const fmt = n => {
    if (!isFinite(n)) return "—";
    const r = Math.round(n * 10000) / 10000;
    return r.toLocaleString("es-PE", { maximumFractionDigits: 4 });
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function weekPct(w) {
    const p = wp(w.id);
    const fc = p.known.length / w.flashcards.length;
    const qz = p.best == null ? 0 : p.best / 100;
    return Math.round((fc * 0.4 + qz * 0.6) * 100);
  }

  /* ---------- navegación ---------- */
  function nav(active) {
    $("#weeknav").innerHTML = `<a href="#inicio" class="${active === "home" ? "on" : ""}">Inicio</a>` +
      W.map(w => `<a href="#${w.id}" class="${active === w.id ? "on" : ""}">S${String(w.num).padStart(2, "0")}</a>`).join("") +
      `<a href="#simulacro" class="${active === "sim" ? "on" : ""}">Simulacro</a>`;
    const on = $("#weeknav .on"); if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
  }

  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split(/[\/-]/).filter(Boolean);
    window.scrollTo(0, 0);
    if (!parts.length || parts[0] === "inicio") return home();
    if (parts[0] === "simulacro") return simulacro();
    if (parts[0] === "errores") return errores();
    const w = byId[parts[0]];
    if (!w) return home();
    week(w, parts[1] || "resumen");
  }
  window.addEventListener("hashchange", route);

  /* ---------- inicio ---------- */
  function home() {
    nav("home");
    const p = load();
    const totalQ = W.reduce((s, w) => s + w.quiz.length, 0);
    const totalF = W.reduce((s, w) => s + w.flashcards.length, 0);
    const known = W.reduce((s, w) => s + wp(w.id).known.length, 0);
    const wrong = W.reduce((s, w) => s + wp(w.id).wrong.length, 0);
    const done = W.filter(w => wp(w.id).best != null);
    const avg = done.length ? Math.round(done.reduce((s, w) => s + wp(w.id).best, 0) / done.length) : null;
    app.innerHTML = `
      <section class="wrap hero">
        <h1>Emprendimiento I · Repaso por semana</h1>
        <p>Semanas 9 a 15: propuesta de valor, MVP, modelo de negocio, experimentos y números, pitch, persuasión y CleanStart. Cada semana tiene resumen, flashcards y quiz.</p>
        <div class="stats">
          <div class="stat"><b>${W.length}</b><span>semanas</span></div>
          <div class="stat"><b>${known}/${totalF}</b><span>flashcards dominadas</span></div>
          <div class="stat"><b>${avg == null ? "—" : avg + "%"}</b><span>promedio de quizzes</span></div>
          <div class="stat"><b>${totalQ}</b><span>preguntas en total</span></div>
        </div>
        <div class="actions">
          <a class="btn primary" href="#simulacro">Simulacro de examen (20 preguntas)</a>
          <a class="btn" href="#errores" ${wrong ? "" : 'aria-disabled="true"'}>Repasar mis errores (${wrong})</a>
          <button class="btn ghost" id="reset">Reiniciar progreso</button>
        </div>
      </section>
      <section class="wrap grid">
        ${W.map(w => {
          const pct = weekPct(w), pr = wp(w.id);
          return `<a class="card" href="#${w.id}" style="--c:${w.color}">
            <span class="num">Semana ${w.num}</span>
            <h3>${esc(w.titulo)}</h3>
            <p>${esc(w.subtitulo)}</p>
            <div class="bar"><i style="width:${pct}%"></i></div>
            <div class="meta"><span>Flashcards ${pr.known.length}/${w.flashcards.length}</span><span>Quiz ${pr.best == null ? "pendiente" : pr.best + "%"}</span></div>
          </a>`;
        }).join("")}
      </section>`;
    $("#reset").onclick = () => { if (confirmReset()) { save({}); home(); } };
  }
  function confirmReset() {
    const b = $("#reset");
    if (b.dataset.armed) return true;
    b.dataset.armed = "1"; b.textContent = "¿Seguro? Toca otra vez";
    setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = "Reiniciar progreso"; } }, 3000);
    return false;
  }

  /* ---------- semana ---------- */
  function week(w, tab) {
    nav(w.id);
    const tabs = [["resumen", "Resumen"], ["flashcards", "Flashcards"], ["quiz", "Quiz"]];
    if (w.calculadora) tabs.push(["calculadora", "Calculadora PE"]);
    app.innerHTML = `
      <div style="--c:${w.color}">
        <header class="wrap whead">
          <div class="num">Semana ${w.num} · ${esc(w.unidad)}</div>
          <h1>${esc(w.titulo)}</h1>
          <p class="sub">${esc(w.subtitulo)}</p>
          <nav class="tabs">${tabs.map(([k, l]) => `<a href="#${w.id}-${k}" class="${tab === k ? "on" : ""}">${l}</a>`).join("")}</nav>
        </header>
        <main class="wrap pane" id="pane"></main>
      </div>`;
    const pane = $("#pane");
    if (tab === "flashcards") return flashcards(w, pane);
    if (tab === "quiz") return quiz(pane, w.quiz.map((q, i) => ({ w, i, q })), { mode: "practice", weekId: w.id });
    if (tab === "calculadora" && w.calculadora) return calculadora(pane);
    resumen(w, pane);
  }

  function resumen(w, pane) {
    const idx = W.indexOf(w);
    pane.innerHTML = `
      <div class="obj"><h4>Objetivos de sesión</h4><ul>${w.objetivos.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>
      <div class="keys"><h4>Lo que no puedes olvidar</h4><ol>${w.clave.map(c => `<li>${esc(c)}</li>`).join("")}</ol></div>
      <div class="toolbar"><span class="pill">${w.secciones.length} temas</span><span class="sp"></span>
        <button class="btn" id="openAll">Expandir todo</button></div>
      ${w.secciones.map((s, i) => `<details class="sec" ${i === 0 ? "open" : ""}><summary>${esc(s.h)}</summary><div class="body">${s.html}</div></details>`).join("")}
      <div class="toolbar" style="margin-top:22px">
        ${idx > 0 ? `<a class="btn" href="#${W[idx - 1].id}">← Semana ${W[idx - 1].num}</a>` : ""}
        <span class="sp"></span>
        <a class="btn" href="#${w.id}-flashcards">Flashcards</a>
        <a class="btn primary" href="#${w.id}-quiz">Hacer el quiz →</a>
      </div>`;
    $("#openAll").onclick = e => {
      const all = pane.querySelectorAll("details.sec");
      const open = [...all].some(d => !d.open);
      all.forEach(d => (d.open = open));
      e.target.textContent = open ? "Contraer todo" : "Expandir todo";
    };
  }

  /* ---------- flashcards ---------- */
  function flashcards(w, pane) {
    let onlyPending = false, order = w.flashcards.map((_, i) => i), pos = 0;
    const deck = () => { const k = wp(w.id).known; return onlyPending ? order.filter(i => !k.includes(i)) : order; };
    function draw() {
      const d = deck(), k = wp(w.id).known;
      if (!d.length) {
        pane.innerHTML = `<div class="empty"><h2>¡Dominaste todas las flashcards de la semana ${w.num}!</h2>
          <p><button class="btn" id="all">Ver todas otra vez</button> <a class="btn primary" href="#${w.id}-quiz">Ir al quiz</a></p></div>`;
        $("#all").onclick = () => { onlyPending = false; pos = 0; draw(); };
        return;
      }
      if (pos >= d.length) pos = 0;
      const i = d[pos], [q, a] = w.flashcards[i];
      pane.innerHTML = `
        <div class="toolbar"><span class="pill">Tarjeta ${pos + 1} de ${d.length} · dominadas ${k.length}/${w.flashcards.length}</span><span class="sp"></span>
          <button class="btn" id="mix">Mezclar</button>
          <button class="btn" id="filt">${onlyPending ? "Ver todas" : "Solo pendientes"}</button></div>
        <div class="flash"><div class="fc" id="fc" tabindex="0" role="button" aria-label="Voltear tarjeta">
          <div class="face"><span class="lbl">Pregunta</span><div class="txt">${esc(q)}</div><span class="hint">Toca o presiona <kbd>Espacio</kbd> para voltear</span></div>
          <div class="face back"><span class="lbl">Respuesta${k.includes(i) ? " · dominada ✓" : ""}</span><div class="txt">${esc(a)}</div></div>
        </div></div>
        <div class="fcnav">
          <button class="btn" id="prev">← Anterior</button>
          <button class="btn bad" id="no">Repasar <kbd>1</kbd></button>
          <button class="btn ok" id="yes">La sé <kbd>2</kbd></button>
          <button class="btn" id="next">Siguiente →</button>
        </div>`;
      const fc = $("#fc");
      fc.onclick = () => fc.classList.toggle("flip");
      $("#prev").onclick = () => { pos = (pos - 1 + d.length) % d.length; draw(); };
      $("#next").onclick = () => { pos = (pos + 1) % d.length; draw(); };
      $("#yes").onclick = () => mark(i, true);
      $("#no").onclick = () => mark(i, false);
      $("#mix").onclick = () => { order = shuffle(order); pos = 0; draw(); };
      $("#filt").onclick = () => { onlyPending = !onlyPending; pos = 0; draw(); };
    }
    function mark(i, ok) {
      const k = new Set(wp(w.id).known);
      ok ? k.add(i) : k.delete(i);
      setWp(w.id, { known: [...k] });
      if (!(onlyPending && ok)) pos++;
      draw();
    }
    keyHandler = e => {
      if (!$("#fc")) return;
      if (e.code === "Space") { e.preventDefault(); $("#fc").classList.toggle("flip"); }
      else if (e.key === "ArrowRight") $("#next").click();
      else if (e.key === "ArrowLeft") $("#prev").click();
      else if (e.key === "1") $("#no").click();
      else if (e.key === "2") $("#yes").click();
    };
    draw();
  }
  let keyHandler = null;
  document.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    if (keyHandler) keyHandler(e);
  });

  /* ---------- quiz (práctica y simulacro) ---------- */
  // items: [{w, i, q}] ; opts.mode: "practice" (feedback inmediato) | "exam" (feedback al final)
  function quiz(pane, items, opts) {
    const qs = shuffle(items).map(it => ({ ...it, order: shuffle(it.q.o.map((_, k) => k)), pick: null }));
    let pos = 0;
    keyHandler = null;
    function draw() {
      if (pos >= qs.length) return finish();
      const it = qs[pos], answered = it.pick != null, practice = opts.mode === "practice";
      pane.innerHTML = `<div class="quiz" style="--c:${it.w.color}">
        <div class="qhead"><span>Pregunta ${pos + 1} de ${qs.length}</span><span>${opts.mode === "exam" ? "Simulacro · respuestas al final" : "Correctas: " + qs.filter(x => x.pick != null && x.pick === x.q.a).length}</span></div>
        <div class="bar" style="margin-bottom:14px"><i style="width:${(pos / qs.length) * 100}%"></i></div>
        <div class="qcard">
          <span class="tag">Semana ${it.w.num} · ${esc(it.w.titulo)}</span>
          <h2>${esc(it.q.q)}</h2>
          ${it.order.map((k, n) => {
            let cls = "";
            if (answered && practice) cls = k === it.q.a ? "right" : (k === it.pick ? "wrong" : "");
            else if (answered) cls = k === it.pick ? "sel" : "";
            return `<button class="opt ${cls}" data-k="${k}" ${answered && practice ? "disabled" : ""}><span class="k">${LETTERS[n]}</span>${esc(it.q.o[k])}</button>`;
          }).join("")}
          ${answered && practice ? `<div class="fb">${it.pick === it.q.a ? '<b class="ok">¡Correcto!</b>' : '<b class="bad">No exactamente.</b>'} ${esc(it.q.e)}</div>` : ""}
          <div class="qfoot">
            ${pos > 0 && !practice ? '<button class="btn" id="back">← Anterior</button>' : ""}
            <button class="btn primary" id="go" ${answered ? "" : "disabled"}>${pos === qs.length - 1 ? "Ver resultado" : "Siguiente →"}</button>
          </div>
        </div></div>`;
      pane.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        if (practice && it.pick != null) return;
        it.pick = +b.dataset.k; draw();
      });
      $("#go").onclick = () => { pos++; draw(); };
      const back = $("#back"); if (back) back.onclick = () => { pos--; draw(); };
      keyHandler = e => {
        const n = "abcdef".indexOf(e.key.toLowerCase());
        const btns = pane.querySelectorAll(".opt");
        if (n >= 0 && n < btns.length && !btns[n].disabled) btns[n].click();
        else if (e.key === "Enter" && !$("#go").disabled) $("#go").click();
      };
    }
    function finish() {
      keyHandler = null;
      const ok = qs.filter(x => x.pick === x.q.a).length;
      const pct = Math.round((ok / qs.length) * 100);
      // actualizar errores por semana
      const byW = {};
      qs.forEach(x => { (byW[x.w.id] = byW[x.w.id] || []).push(x); });
      Object.entries(byW).forEach(([id, arr]) => {
        const wr = new Set(wp(id).wrong);
        arr.forEach(x => x.pick === x.q.a ? wr.delete(x.i) : wr.add(x.i));
        setWp(id, { wrong: [...wr] });
      });
      if (opts.weekId) { const b = wp(opts.weekId).best; if (b == null || pct > b) setWp(opts.weekId, { best: pct }); }
      const msg = pct >= 90 ? "Excelente: estás listo para el examen." : pct >= 70 ? "Bien. Revisa las que fallaste y vuelve a intentarlo." : "Repasa el resumen y vuelve a intentarlo.";
      const back = opts.weekId ? `#${opts.weekId}` : "#inicio";
      pane.innerHTML = `<div class="quiz">
        <div class="result"><p class="big">${ok}/${qs.length}</p><p><b>${pct}%</b> · ${msg}</p>
          <p><button class="btn primary" id="again">Intentar de nuevo</button> <a class="btn" href="${back}">${opts.weekId ? "Volver al resumen" : "Volver al inicio"}</a></p></div>
        <div class="review"><h3>Revisión</h3>
        ${qs.map(x => `<div class="rv ${x.pick === x.q.a ? "okk" : ""}">
          <div class="q">${x.pick === x.q.a ? "✓" : "✗"} ${esc(x.q.q)}</div>
          ${x.pick !== x.q.a ? `<div>Tu respuesta: ${x.pick == null ? "—" : esc(x.q.o[x.pick])}</div>` : ""}
          <div>Correcta: <b>${esc(x.q.o[x.q.a])}</b></div>
          <div class="pill" style="margin-top:4px">${esc(x.q.e)} <span>(Semana ${x.w.num})</span></div></div>`).join("")}
        </div></div>`;
      $("#again").onclick = () => quiz(pane, items, opts);
    }
    draw();
  }

  function simulacro() {
    nav("sim");
    app.innerHTML = `<header class="wrap whead" style="--c:#16181d"><div class="num">Todas las semanas</div><h1>Simulacro de examen</h1>
      <p class="sub">20 preguntas al azar de las semanas 9 a 15, sin ver la respuesta hasta el final.</p></header><main class="wrap pane" id="pane"></main>`;
    const all = W.flatMap(w => w.quiz.map((q, i) => ({ w, i, q })));
    // muestreo balanceado: ~3 por semana
    const per = {}; W.forEach(w => per[w.id] = shuffle(all.filter(x => x.w === w)));
    const pick = []; let r = 0;
    while (pick.length < 20) { W.forEach(w => { if (pick.length < 20 && per[w.id][r]) pick.push(per[w.id][r]); }); r++; }
    quiz($("#pane"), pick, { mode: "exam" });
  }

  function errores() {
    nav("");
    const items = W.flatMap(w => wp(w.id).wrong.map(i => ({ w, i, q: w.quiz[i] })).filter(x => x.q));
    app.innerHTML = `<header class="wrap whead" style="--c:#d64545"><div class="num">Repaso dirigido</div><h1>Mis errores</h1>
      <p class="sub">Las preguntas que fallaste en cualquier quiz o simulacro. Al acertarlas, salen de esta lista.</p></header><main class="wrap pane" id="pane"></main>`;
    if (!items.length) { $("#pane").innerHTML = `<div class="empty"><h2>No tienes errores pendientes</h2><p>Haz un quiz o el simulacro para empezar.</p><a class="btn primary" href="#simulacro">Ir al simulacro</a></div>`; return; }
    quiz($("#pane"), items, { mode: "practice" });
  }

  /* ---------- calculadora punto de equilibrio ---------- */
  function calculadora(pane) {
    keyHandler = null;
    pane.innerHTML = `<div class="calc">
      <div class="panel"><h3>Tus datos</h3>
        <div class="field"><label>Precio de venta por unidad</label><input id="p" type="number" step="any" value="3"></div>
        <div class="field"><label>Costo variable unitario</label><input id="cv" type="number" step="any" value="1"></div>
        <div class="field"><label>Costos fijos mensuales</label><input id="cf" type="number" step="any" value="2000"></div>
        <div class="field"><label>Ventas esperadas (unidades/mes)</label><input id="q" type="number" step="any" value="1500"></div>
        <div class="field"><label>Guerra de precios: baja del precio (%)</label><input id="dp" type="number" step="any" value="10"></div>
        <p class="pill">Ejemplo precargado: el café de la clase (P = $3, CV = $1, CF = $2,000).</p>
      </div>
      <div><div class="kpis" id="kpis"></div><div class="panel chart" id="chart"></div>
        <div class="panel" style="margin-top:14px"><h3>Prueba de estrés (taller S12)</h3><div id="stress"></div></div></div>
    </div>`;
    const ids = ["p", "cv", "cf", "q", "dp"];
    const val = id => parseFloat($("#" + id).value);
    function calc() {
      const P = val("p"), CV = val("cv"), CF = val("cf"), Q = val("q"), DP = val("dp") || 0;
      const MU = P - CV, PE = MU > 0 ? CF / MU : Infinity, U = Q * MU - CF;
      $("#kpis").innerHTML = `
        <div class="kpi"><span>Margen unitario</span><b>${fmt(MU)}</b></div>
        <div class="kpi"><span>Margen (% del precio)</span><b>${P ? fmt(MU / P * 100) + "%" : "—"}</b></div>
        <div class="kpi"><span>Punto de equilibrio</span><b>${isFinite(PE) ? fmt(PE) : "Nunca"}</b></div>
        <div class="kpi"><span>Unidades mínimas</span><b>${isFinite(PE) ? Math.ceil(PE - 1e-9).toLocaleString("es-PE") : "—"}</b></div>
        <div class="kpi"><span>Utilidad con ${fmt(Q)} u.</span><b style="color:${U >= 0 ? "var(--ok)" : "var(--bad)"}">${fmt(U)}</b></div>`;
      const sc = [
        ["Base", P, CV, CF],
        ["1 · Inflación: costo variable +15%", P, CV * 1.15, CF],
        [`2 · Guerra de precios: precio −${fmt(DP)}%`, P * (1 - DP / 100), CV, CF],
        ["3 · Escalamiento: costos fijos +20%", P, CV, CF * 1.2],
        ["Extra · Subir precio +10%", P * 1.1, CV, CF]
      ];
      const pe0 = PE;
      $("#stress").innerHTML = `<table class="t"><tr><th>Escenario</th><th>Margen unitario</th><th>Nuevo PE</th><th>Cambio vs. base</th></tr>` +
        sc.map(([n, p, cv, cf]) => { const mu = p - cv, pe = mu > 0 ? cf / mu : Infinity;
          const ch = isFinite(pe) && isFinite(pe0) ? (pe / pe0 - 1) * 100 : NaN;
          return `<tr><td>${n}</td><td>${fmt(mu)}</td><td>${isFinite(pe) ? fmt(pe) + " → " + Math.ceil(pe - 1e-9).toLocaleString("es-PE") + " u." : "Nunca (margen ≤ 0)"}</td><td>${n === "Base" ? "—" : (isNaN(ch) ? "—" : (ch > 0 ? "+" : "") + fmt(ch) + "%")}</td></tr>`; }).join("") + `</table>
        <p class="pill">Regla: si el margen unitario es cero o negativo, vender más solo te quiebra más rápido.</p>`;
      chart(P, CV, CF, PE, Q);
    }
    function chart(P, CV, CF, PE, Q) {
      const el = $("#chart");
      if (!(P > 0) || !(CF >= 0) || !isFinite(PE)) { el.innerHTML = `<p class="empty">Con estos datos no hay punto de equilibrio: el precio debe ser mayor que el costo variable.</p>`; return; }
      const W_ = 640, H = 300, m = { l: 56, r: 16, t: 16, b: 36 };
      const xmax = Math.max(PE * 2, Q * 1.1, 1), ymax = Math.max(P * xmax, CF + CV * xmax) * 1.05;
      const x = v => m.l + (v / xmax) * (W_ - m.l - m.r), y = v => H - m.b - (v / ymax) * (H - m.t - m.b);
      const ticks = n => [...Array(n + 1)].map((_, i) => i / n);
      el.innerHTML = `<h3 style="margin:0 0 8px;font-size:16px">Gráfico de punto de equilibrio</h3>
      <svg viewBox="0 0 ${W_} ${H}" role="img" aria-label="Gráfico de ingresos y costos">
        ${ticks(4).map(t => `<line x1="${m.l}" x2="${W_ - m.r}" y1="${y(t * ymax)}" y2="${y(t * ymax)}" stroke="var(--line)"/><text x="${m.l - 6}" y="${y(t * ymax) + 4}" font-size="11" text-anchor="end" fill="var(--muted)">${fmt(Math.round(t * ymax))}</text>`).join("")}
        ${ticks(4).map(t => `<text x="${x(t * xmax)}" y="${H - m.b + 16}" font-size="11" text-anchor="middle" fill="var(--muted)">${fmt(Math.round(t * xmax))}</text>`).join("")}
        <polygon points="${x(0)},${y(0)} ${x(PE)},${y(P * PE)} ${x(0)},${y(CF)}" fill="var(--bad)" opacity=".12"/>
        <polygon points="${x(PE)},${y(P * PE)} ${x(xmax)},${y(P * xmax)} ${x(xmax)},${y(CF + CV * xmax)}" fill="var(--ok)" opacity=".14"/>
        <line x1="${x(0)}" y1="${y(CF)}" x2="${x(xmax)}" y2="${y(CF)}" stroke="var(--muted)" stroke-dasharray="4 4"/>
        <line x1="${x(0)}" y1="${y(CF)}" x2="${x(xmax)}" y2="${y(CF + CV * xmax)}" stroke="var(--bad)" stroke-width="2.5"/>
        <line x1="${x(0)}" y1="${y(0)}" x2="${x(xmax)}" y2="${y(P * xmax)}" stroke="var(--ok)" stroke-width="2.5"/>
        <circle cx="${x(PE)}" cy="${y(P * PE)}" r="5" fill="var(--text)"/>
        <text x="${x(PE) + 10}" y="${y(P * PE) + 22}" font-size="12" font-weight="700" fill="var(--text)">PE = ${fmt(PE)} u.</text>
        <text x="${x(xmax) - 4}" y="${y(P * xmax) + 16}" font-size="12" text-anchor="end" fill="var(--ok)">Ingresos</text>
        <text x="${x(xmax) - 4}" y="${y(CF + CV * xmax) + 16}" font-size="12" text-anchor="end" fill="var(--bad)">Costo total</text>
        <text x="${x(xmax) - 4}" y="${y(CF) - 6}" font-size="11" text-anchor="end" fill="var(--muted)">Costo fijo</text>
        <text x="${(m.l + W_ - m.r) / 2}" y="${H - 4}" font-size="11" text-anchor="middle" fill="var(--muted)">Volumen (unidades)</text>
      </svg>`;
    }
    ids.forEach(id => $("#" + id).addEventListener("input", calc));
    calc();
  }

  route();
})();
