/* Zeichnungen: Markt, Buden, Feldlinien, Diagramme */
(function () {
  "use strict";
  const G = {}, f1 = n => Math.round(n * 10) / 10;

  /* ---------- Bude mit gestreiftem Dach; (x,y) = linke untere Ecke, Breite b ---------- */
  const ware = {
    sterne: s => `<path d="M0-13V13M-13 0H13M-9-9L9 9M-9 9L9-9" stroke="${s}" stroke-width="3.2"/>`,
    lebkuchen: s => `<path d="M0 12C-22-4-12-16 0-7C12-16 22-4 0 12Z" fill="${s}"/>`,
    mandeln: s => `<path d="M-9-5H9L0 15Z" fill="${s}"/><circle cx="-5" cy="-8" r="4" fill="${s}"/><circle cx="4" cy="-9" r="4.5" fill="${s}"/>`,
    lichterkette: s => `<path d="M-16-9Q0 5 16-9" stroke="${s}" stroke-width="2" fill="none"/><circle cx="-11" cy="0" r="4" fill="${s}"/><circle cx="0" cy="4" r="4" fill="${s}"/><circle cx="11" cy="0" r="4" fill="${s}"/>`,
    punsch: s => `<path d="M-9-4H7V12H-9Z" fill="${s}"/><path d="M7-1h3q4 0 4 4t-4 4H7M-5-8q-3-4 0-7M2-8q-3-4 0-7" stroke="${s}" stroke-width="2.4" fill="none"/>`,
    krippe: s => `<path d="M-15 13V-1L0-13L15-1V13" stroke="${s}" stroke-width="3" fill="none"/><circle cx="0" cy="2" r="4" fill="${s}"/><path d="M-6 13Q0 3 6 13Z" fill="${s}"/>`,
    karussell: s => `<path d="M-15-3L0-14L15-3Z" fill="${s}"/><path d="M0-3V13M-11-3V7M11-3V7M-14 13H14" stroke="${s}" stroke-width="2.6"/>`
  };
  function bude(id, an, x, y, b) {
    const e = b / 100, n = 10, w = 112 / n;
    let dach = "";
    for (let i = 0; i < n; i++) { const u = -6 + i * w, o = 6 + i * 8.8; dach += `<path fill="${i % 2 ? "var(--tuch)" : "var(--weiss)"}" d="M${f1(o)}-86h8.8L${f1(u + w)}-58a${w / 2} 6 0 0 1 ${-w} 0Z"/>`; }
    return `<g class="bude${an ? " an" : ""}" transform="translate(${f1(x)} ${f1(y)}) scale(${f1(e * 100) / 100})">
      <path class="holz" d="M2-62H98V0H2Z"/><path class="innen" d="M9-54H91V-25H9Z"/><g transform="translate(50 -39)" class="ware" fill="none" stroke-linecap="round" stroke-linejoin="round">${ware[id](an ? "#A3262A" : "#5D6F8E")}</g>
      <path class="theke" d="M5-25H95v7H5Z"/><path class="fuge" d="M21-18V0M40-18V0M60-18V0M79-18V0"/>${dach}<path class="schnee" d="M4-88Q50-97 96-88L94-82Q84-78 76-83Q62-77 50-83Q36-78 26-83Q14-78 6-82Z"/></g>`;
  }
  const stern = (x, y, r) => { let d = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, q = i % 2 ? r * .38 : (i % 4 ? r * .72 : r); d += (i ? "L" : "M") + f1(x + q * Math.cos(a)) + " " + f1(y + q * Math.sin(a)); } return `<path d="${d}Z"/>`; };

  /* ---------- Marktpanorama: an = Liste true/false der Buden, zuend = Stern leuchtet ---------- */
  G.markt = function (ids, an, zuend) {
    let h = "", x = 0, s = 7; const zu = () => (s = (s * 73 + 41) % 101) / 101;
    const haus = (x, b, t, g) => `<path d="M${x} 220V${t}${g === 1 ? `L${x + b / 2} ${t - b * .55}L${x + b} ${t}` : `h${b}`}V220Z"/>`;
    while (x < 1200) { const b = 46 + zu() * 34; if (x + b < 500 || x > 700) h += haus(f1(x), f1(b), f1(128 - zu() * 26), 1); x += b; }
    let fen = ""; for (let i = 0; i < 46; i++) { const fx = 12 + i * 26.2, fy = 136 + zu() * 12; if (fx < 490 || fx > 712) fen += `<path d="M${f1(fx)} ${f1(fy)}h5v8h-5z"/>`; }
    /* Kirche mit Stufengiebel */
    let k = "M520 220V120"; for (let i = 0; i < 6; i++) k += `h13v-11`; k += "h24v11"; for (let i = 0; i < 5; i++) k += `h13v11`; k += "h13V220Z";
    const n = ids.length, b = 108, l = 1200 / n;
    let lichter = ""; for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) { const t = (j + .5) / 6, px = i * l + t * l, py = 112 + 40 * t * (1 - t); lichter += `<circle class="birne${an[i] ? " an" : ""}" cx="${f1(px)}" cy="${f1(py)}" r="3.2"/>`; }
    let kabel = "M0 112"; for (let i = 0; i < n; i++) kabel += `Q${f1(i * l + l / 2)} 132 ${f1((i + 1) * l)} 112`;
    return `<svg class="markt${zuend ? " zuend" : ""}" viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Weihnachtsmarkt bei Nacht, ${an.filter(Boolean).length} von ${n} Buden leuchten${zuend ? ", der große Stern leuchtet" : ""}">
      <g fill="#20365C">${h}</g><g fill="#37507C">${fen}</g><path fill="#1A2C4E" d="${k}"/><circle cx="604" cy="112" r="9" fill="#37507C"/><path fill="#37507C" d="M556 168v-22q6-9 12 0v22zM640 168v-22q6-9 12 0v22z"/>
      <path d="M604 54V45" stroke="#1A2C4E" stroke-width="3"/><defs><radialGradient id="glanz"><stop offset="0" stop-color="#FFCB57"/><stop offset=".35" stop-color="#FFCB57" stop-opacity=".45"/><stop offset="1" stop-color="#FFCB57" stop-opacity="0"/></radialGradient></defs><circle class="schein" cx="604" cy="30" r="90" fill="url(#glanz)"/><g class="stern">${stern(604, 30, 24)}</g>
      <path d="${kabel}" fill="none" stroke="#0F1C36" stroke-width="1.6"/>${lichter}
      <path fill="#DCE6F0" d="M0 216Q300 206 600 214T1200 210V240H0Z"/>
      ${ids.map((id, i) => bude(id, an[i], i * l + (l - b) / 2, 226, b)).join("")}</svg>`;
  };
  G.geraet = (id, an) => `<svg class="geraet" viewBox="0 0 120 104" aria-hidden="true"><path fill="#DCE6F0" d="M0 98Q60 93 120 98V104H0Z"/>${bude(id, an, 10, 100, 100)}</svg>`;

  /* ---------- Hilfen ---------- */
  const svg = (b, h, alt, s, extra) => `<svg class="graph" viewBox="0 0 ${b} ${h}" style="max-width:${b}px" role="img" aria-label="${alt}">${s}</svg>${extra || ""}`;
  const pfeil = (x1, y1, x2, y2, kl, g = 9) => { const l = Math.hypot(x2 - x1, y2 - y1), a = (x2 - x1) / l, b = (y2 - y1) / l, q = g * .42, ex = x2 - g * .8 * a, ey = y2 - g * .8 * b; return `<path class="${kl}" d="M${f1(x1)} ${f1(y1)}L${f1(ex)} ${f1(ey)}"/><path class="${kl} spitze" d="M${f1(x2)} ${f1(y2)}L${f1(x2 - g * a - q * b)} ${f1(y2 - g * b + q * a)}L${f1(x2 - g * a + q * b)} ${f1(y2 - g * b - q * a)}Z"/>`; };
  const spitze = (x, y, a, b, kl, g = 9) => { const q = g * .42; return `<path class="${kl} spitze" d="M${f1(x + a * g / 2)} ${f1(y + b * g / 2)}L${f1(x - a * g / 2 - q * b)} ${f1(y - b * g / 2 + q * a)}L${f1(x - a * g / 2 + q * b)} ${f1(y - b * g / 2 - q * a)}Z"/>`; };
  const txt = (x, y, t, kl = "", an = "middle") => `<text class="${kl}" x="${f1(x)}" y="${f1(y)}" text-anchor="${an}">${t}</text>`;
  const tief = (a, i) => `${a}<tspan class="tief" dy="4">${i}</tspan>`;
  const zeichen = (x, y, z) => `<circle cx="${x}" cy="${y}" r="9" class="${z > 0 ? "plus" : "minus"}"/><path class="vz" d="M${x - 4.5} ${y}h9${z > 0 ? `M${x} ${y - 4.5}v9` : ""}"/>`;

  /* ---------- Feldlinien numerisch verfolgen ---------- */
  function linien(lad, B, H, n, anders) {
    const feld = (x, y) => { let a = 0, b = 0; for (const [u, v, q] of lad) { const dx = x - u, dy = y - v, r = Math.hypot(dx, dy) ** 3 + 1e-6; a += q * dx / r; b += q * dy / r; } const l = Math.hypot(a, b) || 1; return [a / l, b / l]; };
    let aus = "";
    for (const [u, v, q] of lad) {
      if (anders && q < 0 && lad.length > 1) { /* Linien, die von außen kommen */ }
      for (let i = 0; i < n; i++) {
        const w = (i + .5) * 2 * Math.PI / n, vz = q > 0 ? 1 : -1; let x = u + 10 * Math.cos(w), y = v + 10 * Math.sin(w), pk = [[x, y]], ziel = false;
        for (let s = 0; s < 900; s++) {
          const [a, b] = feld(x, y), [c, d] = feld(x + a * vz, y + b * vz); x += 2 * vz * c; y += 2 * vz * d; pk.push([x, y]);
          if (x < 4 || y < 4 || x > B - 4 || y > H - 4) break;
          if (lad.some(([p, o, z]) => z * q < 0 && Math.hypot(x - p, y - o) < 10)) { ziel = true; break; }
        }
        if (ziel && q < 0) continue;                 // schon von der positiven Ladung aus gezeichnet
        aus += `<path class="feld" d="M${pk.filter((_, k) => k % 4 === 0 || k === pk.length - 1).map(p => f1(p[0]) + " " + f1(p[1])).join("L")}"/>`;
        const m = pk[ziel ? pk.length >> 1 : Math.min(pk.length - 6, 18)]; if (m) { const [a, b] = feld(...m); aus += spitze(m[0], m[1], a, b, "feld", 8); }
      }
    }
    return aus;
  }
  const kugel = (x, y) => `<circle cx="${x}" cy="${y}" r="9" class="neutral"/>`;

  const bild = {
    feldbilder() {
      const B = 226, H = 150, bx = (n, x, y, s) => `<g transform="translate(${x} ${y})"><rect class="rahmen" width="${B}" height="${H}" rx="3"/>${s}<circle cx="16" cy="16" r="12" class="marke"/>${txt(16, 21.5, n, "market")}</g>`;
      const dip = linien([[73, 75, 1], [153, 75, -1]], B, H, 10) + kugel(73, 75) + kugel(153, 75);
      let hom = ""; for (let i = 0; i < 6; i++) { const y = 30 + i * 18; hom += `<path class="feld" d="M48 ${y}H178"/>` + spitze(113, y, 1, 0, "feld", 8); } hom += `<path class="platte" d="M44 18V132M182 18V132"/>`;
      const neg = linien([[113, 75, -1]], B, H, 12) + kugel(113, 75);
      const gl = linien([[73, 75, 1], [153, 75, 1]], B, H, 10) + kugel(73, 75) + kugel(153, 75);
      return svg(464, 312, "Vier Feldlinienbilder. A: Linien laufen von der linken zur rechten Ladung. B: parallele Linien zwischen zwei Platten. C: Linien laufen strahlenförmig auf eine Ladung zu. D: Linien zweier Ladungen weichen einander aus.", bx("A", 0, 0, dip) + bx("B", 238, 0, hom) + bx("C", 0, 162, neg) + bx("D", 238, 162, gl));
    },
    superposition() {
      const e = 38, X = x => 90 + x * e, Y = y => 222 - y * e; let g = "";
      for (let i = -1; i <= 6; i++) g += `<path class="gitter" d="M${X(i)} ${Y(5)}V${Y(-1)}"/>`; for (let i = -1; i <= 5; i++) g += `<path class="gitter" d="M${X(-1)} ${Y(i)}H${X(6)}"/>`;
      return svg(370, 280, "Im Punkt P zeigt E1 drei Kästchen nach rechts und E2 vier Kästchen nach oben, die Pfeile bilden einen rechten Winkel", g +
        `<path class="winkel" d="M${X(0) + 24} ${Y(0)}A24 24 0 0 0 ${X(0)} ${Y(0) - 24}"/><circle class="winkelp" cx="${X(0) + 10}" cy="${Y(0) - 10}" r="2.3"/>` +
        pfeil(X(0), Y(0), X(3), Y(0), "rot dick", 13) + pfeil(X(0), Y(0), X(0), Y(4), "gruen dick", 13) + `<circle class="punkt" cx="${X(0)}" cy="${Y(0)}" r="4.5"/>` +
        txt(X(0) - 13, Y(0) + 19, "P") + txt(X(2), Y(0) + 24, tief("E", 1), "kursiv rott") + txt(X(0) - 18, Y(2) + 5, tief("E", 2), "kursiv gruent"));
    },
    kondensator() {
      let s = `<path class="platteF" d="M70 62L250 62L290 30L110 30Z"/><path class="platteF" d="M70 162L250 162L290 130L110 130Z"/><path class="kabel" d="M180 46V8H340V74M180 146V196H340V92"/><path class="kabel" d="M322 74H358M331 92H349" stroke-width="3"/>`;
      s += `<path class="mass" d="M54 62V162M49 62h10M49 162h10"/>` + txt(38, 117, "d", "kursiv") + txt(206, 52, "A", "kursiv") + txt(378, 88, "U", "kursiv") + txt(180, 104, tief("ε", "r"), "kursiv");
      return svg(400, 206, "Plattenkondensator mit Plattenfläche A, Abstand d, Dielektrikum und angelegter Spannung U", s);
    },
    entladung() {
      const ex = 45, ey = 30, X = t => f1(48 + t / 10 * ex), Y = i => f1(22 + (9 - i * 10) * ey); let s = "";
      for (let i = 0; i <= 8; i++) s += `<path class="gitter" d="M${X(i * 10)} ${Y(0)}V${Y(.9)}"/>`; for (let i = 0; i <= 9; i++) s += `<path class="gitter" d="M${X(0)} ${Y(i / 10)}H${X(80)}"/>`;
      let d = ""; for (let t = 0; t <= 80; t++) d += (t ? "L" : "M") + X(t) + " " + Y(.8 * Math.exp(-t / 20));
      s += pfeil(+X(0), +Y(0), +X(80) + 20, +Y(0), "achse") + pfeil(+X(0), +Y(0), +X(0), +Y(.9) - 14, "achse") + `<path class="kurve" d="${d}"/>`;
      for (let i = 1; i <= 8; i++) s += txt(+X(i * 10), +Y(0) + 18, i * 10); for (let i = 2; i <= 8; i += 2) s += txt(+X(0) - 7, +Y(i / 10) + 5, "0," + i, "", "end");
      return svg(448, 338, "Entladekurve: Stromstärke fällt von 0,8 mA in 80 Sekunden fast auf null", s + txt(+X(80) + 14, +Y(0) + 34, "t in s", "", "end") + txt(+X(0) + 10, +Y(.9) - 4, "I in mA", "", "start"));
    },
    potential() {
      const e = 52, X = x => 50 + x * e; let s = "";
      for (let i = 0; i < 5; i++) { const y = 46 + i * 34; s += `<path class="feld blass" d="M${X(6)} ${y}H${X(0)}"/>` + spitze(X(3), y, -1, 0, "feld blass", 8); }
      s += `<path class="platte blau" d="M${X(0)} 26V202"/><path class="platte rotp" d="M${X(6)} 26V202"/>` + txt(X(0), 18, "0 V") + txt(X(6), 18, "300 V");
      for (let i = 0; i <= 6; i++) s += `<path class="achse" d="M${X(i)} 214v7"/>` + txt(X(i), 238, i); s += `<path class="achse" d="M${X(0)} 217.5H${X(6)}"/>` + txt(X(6) + 22, 238, "cm", "", "start");
      for (const [x, y, n] of [[1, 97, "P"], [4, 63, "Q"], [4, 165, "R"]]) s += `<circle class="punkt" cx="${X(x)}" cy="${y}" r="5"/>` + txt(X(x) + 14, y - 7, n, "fett");
      return svg(420, 248, "Plattenkondensator, linke Platte 0 Volt, rechte Platte 300 Volt, Abstand 6 cm. P liegt 1 cm, Q und R liegen 4 cm von der linken Platte entfernt.", s);
    },
    laengsfeld() {
      let s = `<path class="platte blau" d="M70 24V156"/><path class="platte rotp" d="M330 24V156"/><path class="kabel" d="M70 156V186H188M330 156V186H212M188 178v16M212 170v32"/>`;
      for (const y of [44, 136]) s += `<path class="feld blass" d="M328 ${y}H74"/>` + spitze(200, y, -1, 0, "feld blass", 8);
      s += zeichen(84, 90, -1) + pfeil(100, 90, 178, 90, "rot dick", 13) + txt(139, 78, "F", "kursiv rott") + txt(50, 95, "−", "gross") + txt(350, 95, "+", "gross") + txt(200, 222, "200 V");
      return svg(400, 232, "Elektron startet an der negativen Platte und wird zur positiven Platte beschleunigt", s);
    },
    querfeld(offen) {
      const x0 = 96, x1 = 246, xe = 408, y0 = 130, a = .0021, y = x => a * (x - x0) ** 2, yl = y(x1), m = 2 * a * (x1 - x0);
      const bahn = (vz, art) => { let d = `M${x0} ${y0}`; for (let x = x0; x <= x1; x += 5) d += `L${x} ${f1(y0 - vz * y(x))}`; if (art === "gerade") d += `L${xe} ${f1(y0 - vz * (yl + m * (xe - x1)))}`; if (art === "flach") d += `Q${x1 + 14} ${f1(y0 - yl - 4)} ${x1 + 30} ${f1(y0 - yl - 5)}H${xe}`; return d; };
      let s = `<path class="platte rotp" d="M${x0} 66H${x1}"/><path class="platte blau" d="M${x0} 194H${x1}"/>` + txt(171, 56, "+", "gross") + txt(171, 219, "−", "gross");
      for (let x = x0 + 20; x < x1; x += 37) s += `<path class="feld blass" d="M${x} 68V192"/>` + spitze(x, 168, 0, 1, "feld blass", 8);
      const ye = yl + m * (xe - x1), k = (n, d, yy) => `<path class="bahn${offen ? (n === "B" ? " richtig" : " weg") : ""}" d="${d}"/><circle cx="424" cy="${f1(yy)}" r="12" class="marke"/>${txt(424, yy + 5.5, n, "market")}`;
      s += k("A", `M${x0} ${y0}H${xe}`, y0) + k("B", bahn(1, "gerade"), y0 - ye) + k("C", bahn(1, "flach"), y0 - yl - 5) + k("D", bahn(-1, "gerade"), y0 + ye);
      s += pfeil(36, y0, 92, y0, "rot dick", 12) + zeichen(26, y0, -1);
      return svg(444, 310, "Elektron fliegt waagrecht zwischen zwei Platten, oben positiv, unten negativ. Bahn A geradeaus, Bahn B nach oben gekrümmt und danach gerade schräg weiter, Bahn C nach oben gekrümmt und danach waagrecht, Bahn D nach unten gekrümmt und danach gerade schräg weiter.", s).replace('viewBox="0 0 444 310"', 'viewBox="0 -38 444 336"');
    }
  };
  G.bild = (id, ...a) => bild[id] ? bild[id](...a) : "";
  window.GRAFIK = G;
})();
