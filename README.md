# Athletic Reset

Eine deutschsprachige, mobiloptimierte Trainings-App mit fünf Trainingstagen, Daily Mobility und Laufintervallen. Ohne Anmeldung und ohne Build-Schritt.

## Funktionen

- Getrennte Stufen für Athletik und Kraft
- Satz-Häkchen mit Tagesfortschritt und automatischem Pausentimer
- Gewichte je Übung und Stufe mit Anzeige des letzten Eintrags
- Laufintervalle mit Pause und Neustart; der Timer läuft beim Reiterwechsel weiter
- Offline-Nutzung nach dem ersten erfolgreichen Laden über HTTPS
- Backup über die Teilen-Funktion oder als kopierbarer Text

Die Daten bleiben im Browser auf dem jeweiligen Gerät. Regelmäßig ein Backup sichern, insbesondere vor dem Löschen von Browserdaten oder einem Gerätewechsel. Video-Links benötigen Internet. Betriebssysteme können Audio und Hintergrundausführung einschränken; die Timer berechnen beim nächsten Aufruf die verbleibende Zeit anhand der Uhrzeit.

## Lokal öffnen

Im Projektordner:

```sh
python3 -m http.server 8080
```

Anschließend http://localhost:8080 öffnen. Die Service-Worker-Registrierung funktioniert auf HTTPS und localhost. Die Installation auf dem Smartphone über eine HTTPS-Bereitstellung prüfen.

## Veröffentlichen

Die Dateien können unverändert über GitHub Pages oder einen anderen statischen HTTPS-Host bereitgestellt werden. Nach Änderungen an den App-Dateien die Cache-Version in `sw.js` erhöhen. Der Service Worker lädt Seiten bevorzugt aus dem Netz und verwendet bei fehlender Verbindung den Cache.

## Prüfungen

Mit Node.js, ohne zusätzliche Pakete:

```sh
node tests/regression.cjs
```

Die Prüfungen decken JavaScript-Syntax, Satzanzahlen nach Stufenwechsel sowie Lauf-Timer bei Reiterwechsel, Abschluss und Neustart ab. Layout und Offline-Installation zusätzlich im Browser beziehungsweise auf dem Smartphone prüfen.

## Projektstruktur

- `index.html`: Oberfläche, Trainingspläne, Illustrationen und App-Logik
- `sw.js`: Offline-Cache und Aktualisierung
- `manifest.webmanifest`: Installationsdaten
- `tests/regression.cjs`: Funktionstests

## Verbesserungen

- Satzanzahlen folgen den Vorgaben der gewählten Stufe; explizite kombinierte Satzangaben bleiben erhalten.
- Tagesfortschritt zeigt abgeschlossene und gesamte Sätze.
- Lauf-Timer bleibt beim Wechsel in einen anderen Trainingsbereich erhalten.
- Abgeschlossene Läufe lassen sich erneut starten.
- Neue Pausen werden nicht mehr durch einen alten Ausblend-Timer verdeckt.
- Ungültige und negative Gewichte werden abgefangen.
- Offline-Updates verwenden aktuelle Netzwerkantworten; andere Apps behalten ihre eigenen Caches.

### Grafik- und Bedienungsupdate

- Kontrastreichere Übungskarten, deutlichere Figuren und zusätzliche Grafiken für 90/90 und Open Book.
- Grafik antippen: vergrößerte Ansicht mit Wiederholungen, Hinweisen und Video-Link; mit Escape oder „Schließen“ zurück.
- Klickbare Wochenübersicht und Sprung zur nächsten offenen Übung.
- Tages-Häkchen zurücksetzen und unmittelbar rückgängig machen, ohne Gewichte zu löschen. Die Rückgängig-Funktion gilt bis zum Neuladen.
- Zweispaltige Übungskarten auf großen Bildschirmen; kompakte Einzelkarten auf dem Handy.
- Backup als JSON-Datei herunterladen oder öffnen. Vor dem Import werden Struktur, Stufen und Gewichte geprüft. Der Import fragt vor dem Ersetzen nach.
- Die Offline-Funktion lässt sich jetzt auch auf localhost prüfen.

Geprüft: mobile Ansicht mit 319 Pixeln Breite, Desktop-Anordnung mit 1280 Pixeln, Übungsdialog, Fortschritt, Zurücksetzen/Rückgängig, Lauf-Timer beim Reiterwechsel und Ablehnung ungültiger Backup-Daten. Eine echte Installation auf iOS/Android wurde nicht geprüft.

### Bewegte Figuren und eigene Übungsauswahl

- Alle Übungsgrafiken wechseln zwischen zwei schematischen Positionen; Halteübungen zeigen eine kleine Atembewegung. Die Zeichnungen sind eine Orientierung, kein exaktes Technik- oder Tempovorbild.
- „Bewegung pausieren“ funktioniert im Tagesplan und in der vergrößerten Ansicht. Die App berücksichtigt die Systemeinstellung für reduzierte Bewegung und pausiert nicht sichtbare Grafiken.
- Jeder Bereich (A–E, Daily, Laufen) hat drei optionale Alternativen, insgesamt 21.
- Über das Auswahlkästchen jeder Karte lassen sich ursprüngliche und alternative Übungen unabhängig an- und abwählen. Die Originalübungen sind standardmäßig aktiv, Alternativen standardmäßig inaktiv.
- Nur ausgewählte Übungen zählen zum Satzfortschritt. Gespeicherte Gewichte und Häkchen bleiben beim Abwählen erhalten und erscheinen beim erneuten Auswählen wieder.
- „Alternativen ansehen“ springt direkt zu den Ersatzübungen. Die Zeitangaben des ursprünglichen Plans ändern sich bei einer individuellen Zusammenstellung nicht automatisch.
- Der Laufplan lässt sich ebenfalls abwählen; ein laufender Intervall-Timer wird dabei pausiert.
- Auswahl und Animations-Einstellung bleiben nach einem Neuladen erhalten und sind Bestandteil der JSON-Datensicherung. Ältere Backups bleiben lesbar.

Die erweiterten Tests prüfen alle Figuren auf zwei unterschiedliche, gültige Positionen, alle 21 Alternativen, eindeutige Übungskennungen, Auswahlvorgaben, Ausschluss abgewählter Sätze und das Backup der neuen Einstellungen.

### Holiday-Modus

- Oben zwischen **Gym** und **Holiday** umschalten. Im Holiday-Modus bleiben Gym-/Laufplan-/Daily-Reiter ausgeblendet und die Urlaubsblöcke sind direkt erreichbar. Die Wahl bleibt beim Neuladen und offline erhalten, ebenso Gym-Gewichte und bisherige Häkchen.
- **Mo/Fr Kraft & gezielte Sehnenübungen, Di Pilates/Mobility, Mi Sprungkraft, Sa Seil/Kondition, Do/So Erholung.** Alle Urlaubseinheiten funktionieren mit Körpergewicht und Band; beim Seil und bei Sprüngen gibt es Alternativen ohne Absprung. Eine gewählte Alternative ersetzt das Original automatisch. Die Gym-Tage A–E haben Dead Hangs an einer geeigneten Stange.
- Die drei Urlaubsstufen sind unabhängig von den Gym-Stufen. Arbeitsblöcke enthalten Warm-up, Pausen, Übergänge und Cool-down; die Gesamtdauer beträgt 45–57 Minuten. Der optionale Gesamt-Countdown zeigt die verbleibende Zeit je Block und erlaubt keine weitere vollständige Einheit, wenn sie das 60-Minuten-Tagesbudget überschreiten würde. Er zählt ab Start anhand der Uhrzeit auch während Satzpausen. Ausführungs- und Satzpausentimer bleiben verfügbar. Auf dem Handy im Vordergrund lassen, wenn Tonsignale wichtig sind.
- Im Ferienmodus gilt: Kraft darf fordern, Sprünge bleiben frisch und leise, und die Zeitplanung ist kein Grund, zusätzliche harte Sätze einzubauen. Bei einem zu langen Block abkürzen, nicht die Sprungpausen kürzen.
- JSON-Sicherungen behalten das bisherige Format und akzeptieren alte Übungsauswahlen. Die Modus- und Stufenwahl wird mitgesichert; ein laufender Trainings-Countdown bleibt gerätegebunden.
