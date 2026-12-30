# Gipfelmathe – Gleichungen

Offline direkt index.html öffnen. Für GitHub Pages alle Dateien ins Stammverzeichnis eines Repositorys hochladen und unter Settings → Pages die Veröffentlichung aus main und /(root) wählen. Kein Build, keine externen Bibliotheken.

## Einsatz im Unterricht

Neun frei zugängliche Etappen mit je acht Aufgaben. Für eine Kurzrunde eine einzelne Etappe wählen. In der Gipfelprüfung werden zusätzlich Definitionsmengen, Scheinlösungen und Parameter behandelt. Papier und Stift für die Rechnungen bereitlegen.

- Jede erstmals gelöste Aufgabe gibt 10 XP. Wiederholungen kosten keine Punkte.
- Nach einem Fehler erscheint ein Hinweis. „Fehler erklären“ zeigt die Begründung, ab dem zweiten Fehlversuch automatisch.
- Unter „Wiederholen“ bleiben Fehler, bis die Aufgabe in einer neuen Runde auf Anhieb gelingt.
- Zahlen mit Punkt, Komma oder als Bruch eingeben. Periodische Ergebnisse als Bruch eingeben.
- Der Lernstand bleibt im jeweiligen Browserprofil unter der jeweiligen Website gespeichert. Bei gemeinsam genutzten Geräten getrennte Profile verwenden. Keine Übermittlung an die Lehrperson.

## Grundlagen

Aufgaben nach den bereitgestellten Unterrichtsnotizen und dem Blatt „Gleichungen“ (Gymnasium Unterstrass, cb, 2024/26). Die Fotos sind nicht eingebettet. Es gilt ℕ ohne 0. Die fünf Heftbeispiele finden sich in den Etappen 5 bis 8. Aufgaben und Rechenwege stehen in kurs.js, die Auswertung in app.js.

## Prüfungsmodus

Direkt über pruefung.html oder über „Prüfung“ im Lernpfad erreichbar. 9, 18 oder 27 Aufgaben, gleichmässig aus allen neun Etappen gezogen, ohne Dopplungen innerhalb einer Prüfung. Je ein Punkt pro vollständig richtiger Antwort. Bis zur bestätigten Abgabe lassen sich Antworten über die Übersicht ändern. Die Auswertung enthält die eigenen Antworten, Lösungen und Erklärungen.

Die Prüfung bleibt beim Neuladen im selben Tab erhalten (sessionStorage). Eine neu gestartete Prüfung ersetzt das letzte Ergebnis. Getrennt vom Lernpfad, ohne Zeitlimit oder Datenübertragung an Lehrpersonen. Als Selbsttest konzipiert. Die Lösungsschlüssel sind im öffentlich zugänglichen JavaScript enthalten.

Die Prüfungsnote wird linear mit 1 + 5 × (erreichte Punkte / mögliche Punkte) berechnet und auf eine Dezimalstelle gerundet. Die Prozentanzeige wird separat gerundet.

## PDF-Auswertung

Nach der Abgabe den Namen eingeben und „PDF herunterladen“ wählen. Das PDF umfasst alle Aufgaben, eigene Antworten, Abgabedatum, Note, Punkte und Fehlererklärungen. Bei alten Ergebnissen ohne Abgabedatum wird das Exportdatum ausgewiesen. Der Name wird nicht im Prüfungsstand gespeichert. Das PDF enthält personenbezogene Daten und bleibt nach dem Schliessen des Tabs im Downloadordner.

Die PDF-Erstellung läuft im Browser mit lokal gebündeltem jsPDF 4.2.1 und DejaVu Sans (normal und fett). Die Lizenzen stehen im Verzeichnis pdf. Beim Kopieren der Website dieses Verzeichnis mitnehmen.
