/* Spielablauf */
(function () {
  "use strict";
  const A = window.AUFGABEN, G = window.GRAFIK, K = A.konfig;
  const LEHR = new URLSearchParams(location.search).get("ansicht") === "lehrkraft";
  const KEY = "christkindlesmarkt-q12-v1";
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const app = $("#app");

  /* ---------- Daten ---------- */
  const alle = [];                                   // alle Pflichträtsel in Reihenfolge
  const reg = {};
  const anmelden = (r, raum, bonus) => {
    if (typeof r.geheim === "string") r.geheim = entschluesseln(r.geheim);
    r.raum = raum; r.bonus = !!bonus; reg[r.id] = r;
    if (!bonus) { r.nr = alle.length; alle.push(r); }
  };
  function entschluesseln(s) {
    const b = atob(s), u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i) ^ ((i * 37 + 91) & 255);
    return JSON.parse(new TextDecoder().decode(u));
  }
  A.raeume.forEach(q => { q.raetsel.forEach(r => anmelden(r, q)); if (q.bonus) anmelden(q.bonus, q, true); });
  anmelden(A.finale, null);

  /* ---------- Spielstand ---------- */
  const neu = () => ({ team: "", start: false, sek: 0, ende: false, gelesen: {}, r: {} });
  let Z = neu();
  if (!LEHR) try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.r) Z = Object.assign(neu(), s); } catch (e) { /* kein Speicher */ }
  const sichern = () => { if (!LEHR) try { localStorage.setItem(KEY, JSON.stringify(Z)); } catch (e) { /* kein Speicher */ } };
  const st = id => Z.r[id] || (Z.r[id] = { h: 0, v: 0, auf: 0, e: {} });   // h: geöffnete Hinweise, v: Fehlversuche, auf: geöffnet bei Sekunde, e: Eingaben
  const geloest = id => !!(Z.r[id] && Z.r[id].ok);
  const raumFertig = q => q.raetsel.every(r => geloest(r.id));
  const raumOffen = q => { const i = A.raeume.indexOf(q); return LEHR || i === 0 || raumFertig(A.raeume[i - 1]); };
  const finaleOffen = () => LEHR || A.raeume.every(raumFertig);
  const strafe = () => Object.values(Z.r).reduce((s, x) => s + (x.h >= 2 ? K.strafeAnsatz : 0) + (x.h >= 3 ? K.strafeLoesung : 0), 0);
  const gutschrift = () => A.raeume.filter(q => q.bonus && geloest(q.bonus.id) && st(q.bonus.id).h < 3).length * (K.bonusMinuten || 0);

  /* ---------- Text und Formeln ---------- */
  const tex = s => String(s).replace(/([„(]?)\$([^$]+)\$([.,;:?!)“]*)/g, (_, v, f, n) => { const h = v + katex.renderToString(f, { throwOnError: false, strict: false }) + n; return f.length < 42 ? `<span class="nb">${h}</span>` : h; });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mmss = s => { const a = Math.abs(Math.floor(s)); return `${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`; };

  /* ---------- Uhr ---------- */
  let zuletzt = Date.now();
  setInterval(() => {
    const j = Date.now(), d = (j - zuletzt) / 1000; zuletzt = j;
    if (!Z.start || Z.ende || LEHR) return;
    if (d > 0 && d < 900) Z.sek += d;                // längere Lücken (Gerät im Ruhezustand) zählen nicht
    uhr(); sichern();
  }, 1000);
  function uhr() {
    const e = $("#uhr"); if (!e) return;
    const rest = K.minuten * 60 - Z.sek;
    e.textContent = LEHR ? "Ansicht" : (rest < 0 ? "+" : "") + mmss(rest);
    $("#uhrtext").textContent = LEHR ? "für Lehrkräfte, ohne Zeit" : rest < 0 ? "über der Zeit, spielt ruhig zu Ende" : "bis zur Eröffnung";
    e.classList.toggle("knapp", !LEHR && rest < 180);
    const l = $("#loesungKnopf"); if (l) loesungKnopf(l);
  }

  /* ---------- Markt und Codeleiste ---------- */
  const buden = alle.filter(r => r.raum).map(r => r.id);
  const marktbild = voll => G.markt(buden, buden.map(id => voll || geloest(id)), voll || geloest(A.finale.id));
  function leiste() {
    const n = buden.filter(geloest).length;
    $("#marktplatz").innerHTML = marktbild(document.body.dataset.seite === "ende");
    $("#stand").textContent = geloest(A.finale.id) ? "Der ganze Markt leuchtet" : `${n} von ${buden.length} Buden leuchten`;
    $("#code").innerHTML = A.raeume.map(q => { const ok = raumFertig(q); return `<span class="ziffer${ok ? " da" : ""}" aria-label="${q.zahl.name}: ${ok ? q.zahl.wert : "noch unbekannt"}">${ok ? q.zahl.wert : "?"}</span>`; }).join("");
    $("#aufschlag").textContent = strafe() ? `Aufschlag für Hilfen: ${strafe()} min` : "";
    uhr();
  }

  /* ---------- Seiten ---------- */
  let cleanup = null;
  function zeige(html, titel) {
    if (cleanup) { cleanup(); cleanup = null; }
    app.innerHTML = html; document.title = titel + " – Blackout am Christkindlesmarkt";
    document.body.dataset.seite = location.hash.split("/")[1] || "start";
    document.body.classList.toggle("imSpiel", (Z.start || LEHR) && !document.body.classList.contains("start"));
    scrollTo(0, 0); const h = $("h1", app); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    leiste();
  }
  function weg(h) { if (location.hash === h) route(); else location.hash = h; }

  function startseite() {
    document.body.classList.add("start");
    const weiter = Z.start && !Z.ende;
    zeige(`<section class="titelblatt">
        <h1>Blackout am Christkindlesmarkt</h1>
        <div class="zwei"><div>
        <p class="lead">Eine halbe Stunde vor der Eröffnung fällt auf dem Nürnberger Hauptmarkt der Strom aus. Ihr sitzt im Technikhäuschen, und die elektrische Tür geht nicht mehr auf.</p>
        <p>Die Notstromanlage hat jemand mit einem Faible für Physik gesichert: An jeder Bude hängt ein Rätsel. Löst sie alle, findet den Code für den großen Stern und bringt das Licht zurück.</p>
        ${weiter ? `<div class="knopfreihe"><button class="haupt" id="weiter">Weiterspielen</button><button class="neben" id="neu">Neu beginnen</button></div><p class="klein">${Z.team ? `Team „${esc(Z.team)}“, ` : ""}${mmss(Z.sek)} Minuten gespielt.</p>`
        : `<form id="los"><label for="team">Teamname (freiwillig, bleibt auf diesem Gerät)</label><div class="knopfreihe"><input id="team" maxlength="30" autocomplete="off"><button class="haupt">Notstrom einschalten</button></div></form>`}
        </div><dl class="regeln"><div><dt>Das braucht ihr</dt><dd>Ein Gerät zu zweit, Papier, Stift, Taschenrechner und, wenn ihr wollt, die Formelsammlung.</dd></div>
        <div><dt>So spielt ihr</dt><dd>Eine Person ist Plus, eine ist Minus. Die Aufgaben sind aufgeteilt: Jede Person überlegt ihren Teil, dann erklärt ihr ihn euch und gebt gemeinsam ein. Nach jeder Bude wechselt die Tastatur.</dd></div>
        <div><dt>Wenn ihr feststeckt</dt><dd>Der erste Hinweis ist umsonst. Der zweite kostet ${K.strafeAnsatz} Minute, der Lösungsweg ${K.strafeLoesung} Minuten. Das verlängert nur eure Wertungszeit.</dd></div></dl></div>
      </section>`, "Start");
    const los = $("#los");
    if (los) los.onsubmit = e => { e.preventDefault(); const t = $("#team").value.trim(); Z = neu(); Z.team = t; Z.start = true; zuletzt = Date.now(); sichern(); weg("#/raum/r1"); };
    if (weiter) { $("#weiter").onclick = () => weg(aktuell()); $("#neu").onclick = () => { if (confirm("Der bisherige Spielstand wird gelöscht. Neu beginnen?")) { Z = neu(); sichern(); startseite(); } }; }
  }
  const aktuell = () => finaleOffen() && !LEHR ? "#/finale" : "#/raum/" + (A.raeume.find(q => !raumFertig(q)) || A.raeume[0]).id;

  function raumseite(q) {
    const fertig = raumFertig(q), i = A.raeume.indexOf(q), nx = A.raeume[i + 1];
    const b = q.bonus;
    zeige(`<nav class="weg">${wegweiser(q.id)}</nav>
      <header class="raumkopf"><h1>${q.name}</h1><p class="thema">${q.thema}</p></header>
      <p class="einleitung">${tex(fertig ? q.fertig : q.einleitung)}</p>
      <div class="szene">${q.raetsel.map(r => `<a class="objekt${geloest(r.id) ? " an" : ""}" href="#/r/${r.id}">${G.geraet(r.id, geloest(r.id))}<span class="oname">${r.titel}</span><span class="ostatus">${geloest(r.id) ? "leuchtet" : "dunkel"}</span></a>`).join("")}</div>
      ${fertig ? `<div class="tuer"><a class="haupt" href="${nx ? "#/raum/" + nx.id : "#/finale"}">${nx ? `Weiter: ${nx.name}` : "Zum großen Stern"}</a>
        ${b && !geloest(b.id) ? `<p>Ihr liegt gut in der Zeit? Das <a href="#/r/${b.id}">${b.titel}</a> ist freiwillig und bringt ${K.bonusMinuten} Minuten Gutschrift auf die Wertungszeit. Richtwert: Verlasst diesen Raum spätestens nach ${q.plan} Minuten.</p>` : ""}</div>`
      : `<p class="plan">Die Reihenfolge könnt ihr frei wählen. Richtwert: Nach ${q.plan} Minuten Spielzeit solltet ihr hier fertig sein.${LEHR && b ? ` <a href="#/r/${b.id}">${b.titel}</a>` : ""}</p>`}`, q.name);
  }
  function wegweiser(id) {
    return A.raeume.map(q => raumOffen(q) ? `<a href="#/raum/${q.id}"${q.id === id ? ' aria-current="page"' : ""}>${q.name}</a>` : `<span>${q.name}</span>`).join("") +
      (finaleOffen() ? `<a href="#/finale"${id === "finale" ? ' aria-current="page"' : ""}>Großer Stern</a>` : "<span>Großer Stern</span>");
  }

  /* ---------- Rätsel ---------- */
  function feldHtml(r, f, i, s) {
    const id = "f_" + f.id, w = s.e[f.id] || "";
    if (f.typ === "wf") {
      const t = r.jaNein || ["wahr", "falsch"];
      return `<fieldset class="schalter" data-feld="${f.id}"><legend><span class="nr">${i + 1}</span><span>${tex(f.label)}</span></legend><div class="wahl">${["w", "f"].map((v, k) => `<label><input type="radio" name="${id}" value="${v}"${w === v ? " checked" : ""}><span>${t[k]}</span></label>`).join("")}</div></fieldset>`;
    }
    if (f.typ === "auswahl")
      return `<div class="feld" data-feld="${f.id}"><label for="${id}">${tex(f.label)}</label><span class="ein"><select id="${id}"><option value="">bitte wählen</option>${f.optionen.map(o => `<option${w === o ? " selected" : ""}>${o}</option>`).join("")}</select></span></div>`;
    return `<div class="feld" data-feld="${f.id}"><label for="${id}">${tex(f.label)}</label><span class="ein"><input id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(w)}">${f.einheit ? `<span class="einheit">${tex(f.einheit)}</span>` : ""}</span></div>`;
  }
  function raetselseite(r) {
    const s = st(r.id), zurueck = r.raum ? "#/raum/" + r.raum.id : null;
    if (!s.auf && !LEHR) { s.auf = Z.sek || .01; sichern(); }
    const tipp = r.bonus || r.nr % 2 ? "Minus" : "Plus", bild = r.grafik ? G.bild(r.grafik, s.ok) : "";
    zeige(`<nav class="weg">${wegweiser(r.raum ? r.raum.id : "finale")}</nav>
      <article class="raetsel${bild ? " mitBild" : ""}${s.ok ? " offen" : ""}">
        <header class="raumkopf"><h1>${r.titel}</h1><p class="thema">${r.raum ? "etwa " + r.minuten + " Minuten" : "die letzte Aufgabe"}, an der Tastatur: ${tipp}</p></header>
        <div class="blatt">
          <div class="angabe">${tex(r.text)}
            ${r.plus ? `<dl class="rollen"><div><dt>Plus</dt><dd>${tex(r.plus)}</dd></div><div><dt>Minus</dt><dd>${tex(r.minus)}</dd></div></dl>` : ""}</div>
          ${bild ? `<figure id="bild">${bild}</figure>` : ""}
        </div>
        <form id="schloss" novalidate class="${r.felder.some(f => f.typ === "wf") ? "wf" : ""}">
          <div class="felder">${r.felder.map((f, i) => feldHtml(r, f, i, s)).join("")}</div>
          <div class="knopfreihe"><button class="haupt" id="pruefen">Strom einschalten</button></div>
          <div id="meldung" role="status" aria-live="polite"></div>
        </form>
        <section id="erfolg"></section>
        <section id="hilfen" aria-label="Hilfen"></section>
        ${zurueck ? `<p class="zurueck"><a href="${zurueck}">Zurück in die Gasse</a></p>` : ""}
      </article>`, r.titel);
    const form = $("#schloss");
    form.oninput = () => { r.felder.forEach(f => s.e[f.id] = lies(f)); sichern(); };
    form.onsubmit = e => { e.preventDefault(); pruefe(r); };
    if (s.ok) erfolg(r, false); else hilfen(r);
  }
  const lies = f => f.typ === "wf" ? (($(`input[name="f_${f.id}"]:checked`) || {}).value || "") : $("#f_" + f.id).value.trim();
  function zahl(t) {
    t = t.replace(/[−–]/g, "-").replace(/\s|%|°/g, "").replace(",", ".");
    const b = t.match(/^([+-]?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    if (b) return +b[2] ? b[1] / b[2] : NaN;
    return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(t) ? +t : NaN;
  }
  function passt(soll, ist, f) {
    if (f.typ) return soll === ist;
    const z = zahl(ist); if (isNaN(z)) return false;
    return typeof soll === "object" ? z >= soll.von - 1e-9 && z <= soll.bis + 1e-9 : Math.abs(z - soll) < 1e-6;
  }
  function pruefe(r) {
    const s = st(r.id), m = $("#meldung"), g = r.geheim;
    if (s.ok) return;
    const ein = {}; r.felder.forEach(f => ein[f.id] = lies(f));
    const leer = r.felder.filter(f => !ein[f.id]);
    if (leer.length) { m.className = "hinw"; m.textContent = "Füllt zuerst alle Felder aus."; return; }
    const komisch = r.felder.filter(f => !f.typ && isNaN(zahl(ein[f.id])));
    if (komisch.length) { m.className = "hinw"; m.innerHTML = "Gebt eine Zahl ein, zum Beispiel 2,5 oder -3."; $("#f_" + komisch[0].id).focus(); return; }
    const ok = r.felder.filter(f => passt(g.loesung[f.id], ein[f.id], f));
    if (ok.length === r.felder.length) {
      s.ok = true; s.sek = Z.sek; sichern();
      if (!r.raum) { $("#bild").innerHTML = G.bild(r.grafik, true); finaleGeloest(); }
      $(".raetsel").classList.add("offen"); erfolg(r, true); leiste(); return;
    }
    s.v++; sichern();
    /* typische Fehler gezielt kommentieren */
    const tipps = (g.fehler || []).filter(x => { const f = r.felder.find(y => y.id === x.feld); if (ok.includes(f)) return false; return f.typ ? ein[x.feld] === x.wert : passt(x.von !== undefined ? { von: x.von, bis: x.bis } : x.wert, ein[x.feld], f); }).map(x => x.text);
    const nurZahlen = r.felder.every(f => !f.typ);
    $$("[data-feld]").forEach(d => { const f = r.felder.find(y => y.id === d.dataset.feld); d.classList.toggle("richtig", !f.typ && ok.includes(f)); d.classList.toggle("falsch", !f.typ && !ok.includes(f)); });
    const n = r.felder.length, z = ok.length;
    m.className = "fehl";
    m.innerHTML = `<p>Die Sicherung springt wieder raus. ${z === 0 ? "Keine Eingabe stimmt" : z === 1 ? "Eine von " + n + " Eingaben stimmt" : z + " von " + n + " Eingaben stimmen"}.${nurZahlen && z ? " Die richtigen sind abgehakt." : ""}</p>` + tipps.map(t => `<p>${tex(t)}</p>`).join("") + (s.v >= 2 && s.h === 0 ? "<p>Holt euch den ersten Hinweis, er kostet nichts.</p>" : "");
    /* kurze Sperre gegen Durchprobieren */
    let t = LEHR ? 0 : (r.wartezeit || 6); const k = $("#pruefen");
    if (t) { k.disabled = true; const tick = () => { if (!t) { k.disabled = false; k.textContent = "Strom einschalten"; clearInterval(iv); return; } k.textContent = `Strom einschalten (${t--} s)`; }; const iv = setInterval(tick, 1000); tick(); cleanup = () => clearInterval(iv); }
    if (s.h === 0) hilfen(r);
  }
  function loesungKnopf(b) {
    const r = reg[b.dataset.r], s = st(r.id), rest = LEHR ? 0 : Math.ceil(s.auf + K.loesungAbMinuten * 60 - Z.sek);
    b.disabled = rest > 0;
    b.innerHTML = `Lösungsweg ansehen <small>${rest > 0 ? "verfügbar in " + mmss(rest) + " min" : "+" + K.strafeLoesung + " min"}</small>`;
  }
  function hilfen(r) {
    const s = st(r.id), h = r.geheim.hinweise, e = $("#hilfen");
    const auf = h.slice(0, s.h).map((t, i) => `<div class="hilfe"><h2>${i ? "Ansatz" : "Denkanstoß"}</h2><p>${tex(t)}</p></div>`).join("") + (s.h >= 3 ? `<div class="hilfe"><h2>Lösungsweg</h2>${tex(r.geheim.weg)}<p>Schreibt den Weg mit, erklärt ihn euch gegenseitig und tragt dann die Ergebnisse ein.</p></div>` : "");
    const kn = s.h === 0 ? `<button class="neben" id="mehr">Denkanstoß holen <small>kostenlos</small></button>` : s.h === 1 ? `<button class="neben" id="mehr">Ansatz holen <small>+${K.strafeAnsatz} min</small></button>` : s.h === 2 ? `<button class="neben" id="loesungKnopf" data-r="${r.id}"></button>` : "";
    e.innerHTML = auf + kn;
    const b = $("#mehr") || $("#loesungKnopf");
    if (b) { if (b.id === "loesungKnopf") loesungKnopf(b); b.onclick = () => { s.h++; sichern(); hilfen(r); leiste(); }; }
  }
  function erfolg(r, frisch) {
    const s = st(r.id), q = r.raum, zu = q && raumFertig(q);
    $("#hilfen").innerHTML = ""; $("#meldung").innerHTML = ""; $("#meldung").className = "";
    const g = r.geheim; r.felder.forEach(f => { const el = $("#f_" + f.id); if (el && !s.e[f.id]) el.value = (g.zeige && g.zeige[f.id]) || g.loesung[f.id]; });
    $$("#schloss input,#schloss select,#schloss button").forEach(x => x.disabled = true); $("#pruefen").hidden = true;
    $$("[data-feld]").forEach(d => { d.classList.remove("falsch"); d.classList.add("richtig"); });
    const offen = q && !r.bonus ? q.raetsel.find(x => !geloest(x.id)) : null;
    $("#erfolg").innerHTML = `<h2 tabindex="-1">${r.raum ? "Die Bude leuchtet" : "Der Stern zündet"}</h2>
      <div class="merke"><h3>Merkt euch</h3><p>${tex(r.geheim.merke)}</p></div>
      ${s.h < 3 ? `<details><summary>Lösungsweg vergleichen</summary>${tex(r.geheim.weg)}</details>` : ""}
      <div class="knopfreihe"><a class="haupt" href="${q ? "#/raum/" + q.id : "#/ende"}">${!q ? "Auf den Markt" : zu ? "Zurück in die Gasse, alle Buden leuchten" : "Zurück in die Gasse"}</a>${offen ? `<a class="neben" href="#/r/${offen.id}">Gleich weiter: ${offen.titel}</a>` : ""}</div>`;
    if (frisch) { const h = $("#erfolg h2"); h.focus({ preventScroll: true }); h.scrollIntoView({ block: "center", behavior: "smooth" }); }
  }
  function finaleGeloest() {
    if (LEHR) return;
    Z.ende = true; sichern();
    const ohne = alle.filter(r => st(r.id).h < 3).length;
    window.SCORM.fertig(Math.round(100 * ohne / alle.length));
  }

  function endseite() {
    const w = Z.sek + strafe() * 60 - gutschrift() * 60;
    const hilfe = r => { const h = st(r.id).h; return ["ohne Hilfe", "mit Denkanstoß", "mit Ansatz", "mit Lösungsweg"][h]; };
    zeige(`<section class="ende">
      <h1>Es werde Licht</h1>
      <p class="lead">Der Stern zündet, der ganze Markt leuchtet, und die Tür des Technikhäuschens springt auf. Draußen riecht es nach gebrannten Mandeln.</p>
      <p class="lead">Frohe Weihnachten und schöne Ferien!</p>
      <dl class="bilanz">${Z.team ? `<div><dt>Team</dt><dd>${esc(Z.team)}</dd></div>` : ""}<div><dt>Spielzeit</dt><dd>${mmss(Z.sek)} min</dd></div><div><dt>Aufschlag für Hilfen</dt><dd>${strafe()} min</dd></div><div><dt>Wertungszeit</dt><dd>${w < 0 ? "0:00" : mmss(w)} min</dd></div></dl></section>
      <section class="protokoll"><h2>Das nehmt ihr mit</h2><p>Wo ihr Hilfe gebraucht habt, lohnt sich nach den Ferien ein zweiter Blick.</p>
      ${A.raeume.map(q => `<h3>${q.thema}</h3><ul>${q.raetsel.concat(q.bonus && geloest(q.bonus.id) ? [q.bonus] : []).map(r => `<li class="h${st(r.id).h}"><p><b>${r.titel}</b>, ${hilfe(r)}</p><p>${tex(r.geheim.merke)}</p></li>`).join("")}</ul>`).join("")}<h3>Querfeld</h3><ul><li class="h${st(A.finale.id).h}"><p><b>${A.finale.titel}</b>, ${hilfe(A.finale)}</p><p>${tex(A.finale.geheim.merke)}</p></li></ul>
      <div class="knopfreihe nichtDruck"><button class="haupt" id="druck">Protokoll drucken</button><button class="neben" id="nochmal">Neu beginnen</button></div></section>`, "Geschafft");
    $("#druck").onclick = () => print();
    $("#nochmal").onclick = () => { if (confirm("Der Spielstand wird gelöscht. Neu beginnen?")) { Z = neu(); sichern(); weg("#/"); } };
  }

  /* ---------- Wegweiser ---------- */
  function route() {
    const [, a, b] = location.hash.split("/");
    if (!Z.start && !LEHR || !a) { if (LEHR && !a) { document.body.classList.remove("start"); return raumseite(A.raeume[0]); } return startseite(); }
    document.body.classList.remove("start");
    if (a === "raum") { const q = A.raeume.find(x => x.id === b); if (q && raumOffen(q)) return raumseite(q); }
    if (a === "r") { const r = reg[b]; if (r && r.raum && raumOffen(r.raum) && (!r.bonus || LEHR || raumFertig(r.raum))) return raetselseite(r); }
    if (a === "finale" && finaleOffen()) return raetselseite(A.finale);
    if (a === "ende" && (Z.ende || LEHR)) return endseite();
    weg(aktuell());
  }
  addEventListener("hashchange", route);
  route();
})();
