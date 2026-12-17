# Blackout am Christkindlesmarkt

Digitaler Escape Room für zwei Personen an einem Gerät, Physik Q12 (elektrisches Feld, Kondensator, Potential, geladene Teilchen im Feld). Dauer: höchstens 30 Minuten. Benötigt werden Papier, Stift und Taschenrechner.

Reine HTML-Seite: kein Server, keine Anmeldung, keine Cookies, keine Aufrufe fremder Server. Der Spielstand liegt nur im Browser des Geräts (localStorage).

## Auf GitHub Pages veröffentlichen

1. Alle Dateien dieses Ordners in ein Repository legen, `index.html` auf der obersten Ebene.
2. Settings, Pages, „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
3. Nach kurzer Zeit ist das Spiel unter `https://<name>.github.io/<repository>/` erreichbar.

Mit `imsmanifest.xml` ist der Ordner zugleich ein SCORM-1.2-Paket.

## Verwendete Bausteine

KaTeX (MIT-Lizenz), Schriften Zilla Slab und Source Sans 3 (SIL Open Font License). Lizenztexte liegen in `lib/katex` und `fonts`.
