/* Meldet Bearbeitung und Ergebnis an ein LMS (SCORM 1.2), falls eines da ist.
   Auf GitHub Pages passiert hier nichts. */
(function () {
  "use strict";
  let api = null, start = Date.now(), zu = false;
  try {
    let w = window;
    for (let i = 0; i < 10 && w; i++) { if (w.API) { api = w.API; break; } if (w.parent === w) break; w = w.parent; }
    if (!api && window.opener && window.opener.API) api = window.opener.API;
  } catch (e) { api = null; }
  const ruf = (n, ...a) => { try { return api ? api[n](...a) : ""; } catch (e) { return ""; } };
  if (api) {
    ruf("LMSInitialize", "");
    const st = ruf("LMSGetValue", "cmi.core.lesson_status");
    if (!["completed", "passed"].includes(st)) { ruf("LMSSetValue", "cmi.core.lesson_status", "incomplete"); ruf("LMSCommit", ""); }
    addEventListener("pagehide", () => {
      if (zu) return; zu = true;
      const s = Math.floor((Date.now() - start) / 1000), z = n => String(n).padStart(2, "0");
      ruf("LMSSetValue", "cmi.core.session_time", `${String(Math.floor(s / 3600)).padStart(4, "0")}:${z(Math.floor(s / 60) % 60)}:${z(s % 60)}`);
      ruf("LMSCommit", ""); ruf("LMSFinish", "");
    });
  }
  window.SCORM = { fertig(prozent) {
    ruf("LMSSetValue", "cmi.core.score.min", "0"); ruf("LMSSetValue", "cmi.core.score.max", "100");
    ruf("LMSSetValue", "cmi.core.score.raw", String(prozent));
    ruf("LMSSetValue", "cmi.core.lesson_status", "completed"); ruf("LMSCommit", "");
  } };
})();
