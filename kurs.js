const kurs = [
['Aussagen erkennen','Einfach','Eine Aussage ist wahr oder falsch. Bei einer Aussageform wie x + 3 = 7 hängt das Urteil vom eingesetzten Wert ab. Eine Lösung macht die Gleichung wahr.',`
Ist diese Aussage wahr oder falsch?|7 + 5 = 12|Wahr;Falsch|Zähle von 7 fünf Schritte weiter.|Du landest bei 12. Beide Seiten sind gleich.
Und wie steht es mit diesem Quadrat?|11² = 111|Falsch;Wahr|11² bedeutet 11 · 11.|11 · 11 ergibt 121.
Was liegt hier vor?|x + 3 = 7|Aussageform;Wahre Aussage;Falsche Aussage|Teste einmal 4 und einmal 5.|Für 4 stimmt die Gleichung, für 5 nicht.
Welche Zeilen sind Aussagen?||+2 < 1;3² = 9;x + 1 = 4;y > 2|Auch eine falsche Aussage zählt.|Bei 2 < 1 und 3² = 9 steht der Wahrheitswert fest.
Setze a = 6 ein. Was ergibt die linke Seite?|2(a + 14) = 48|40|Berechne zuerst die Klammer.|2 · (6 + 14) = 2 · 20 = 40. Die linke Seite hat den Wert 40, die Gleichung ist für a = 6 falsch.
Erfüllt a = 10 die Gleichung?|2(a + 14) = 48|Ja;Nein|Setze 10 für a ein.|2 · 24 = 48. Damit ist 10 eine Lösung.
Welche Werte erfüllen die Gleichung?|x² = 9|+3;−3;9;0|Multipliziere jede Zahl mit sich selbst.|Auch (−3) · (−3) ergibt 9.
Finde den Wert, der die Aussage wahr macht.|2(a + 14) = 48|10|Halbiere zuerst 48.|a + 14 = 24, also a = 10.`],
['Zahlenmengen','Einfach','Hier beginnt ℕ bei 1. ℕ₀ enthält auch 0. ℤ umfasst alle ganzen Zahlen, ℤ⁻ die negativen ganzen Zahlen. ℚ besteht aus allen Zahlen, die sich als Bruch ganzer Zahlen mit Nenner ungleich 0 darstellen lassen. Zu ℝ gehören auch irrationale Zahlen wie π und √2.',`
Welche Zahl gehört zu ℕ?|ℕ = {1, 2, 3, …}|4;0;−2|Hier beginnt das Zählen bei 1.|4 ist eine positive ganze Zahl.
Welche Zahl kommt bei ℕ₀ hinzu?|ℕ₀ = ℕ ∪ {?}|0|Beachte den kleinen Index.|ℕ₀ beginnt bei 0.
Welche Zahlen gehören zu ℤ⁻?||+−7;−1;0;−0,5;3|Gesucht sind negative ganze Zahlen.|0 ist weder negativ noch positiv. −0,5 ist keine ganze Zahl.
Welche der angegebenen Mengen enthält −12 und ist in allen anderen passenden Mengen enthalten?|−12|ℤ;ℕ;ℚ;ℝ|Negative Zahlen liegen ausserhalb von ℕ.|ℤ enthält −12 und ist in ℚ und ℝ enthalten.
Welche Zahlen sind rational?||+0,75;−2;1/3;√2;π|Suche Zahlen, die sich als Bruch schreiben lassen.|0,75 = 3/4 und −2 = −2/1. √2 und π sind irrational.
Welche Zahl ist irrational?||√7;√9;−5/9|Prüfe, ob unter der Wurzel eine Quadratzahl steht.|√9 = 3. −5/9 ist rational. Die Wurzel aus 7 lässt sich nicht als Bruch ganzer Zahlen schreiben.
Ordne nach Inklusion. Jede Menge soll eine echte Teilmenge der nächsten sein.||>ℕ;ℕ₀;ℤ;ℚ;ℝ|Beginne mit den positiven ganzen Zahlen.|Jede Menge ist ganz in der nächsten enthalten.
In welchen Mengen liegt die Zahl?|−√16|+ℤ⁻;ℤ;ℚ;ℝ;ℕ₀|Ziehe zuerst die Wurzel. Das Minus bleibt davor.|−√16 = −4. Die Zahl ist negativ, ganz, rational und reell.`],
['Lösungsmengen','Leicht','G legt fest, welche Werte erlaubt sind. L enthält genau die Werte aus G, die die Gleichung erfüllen. Für x² = 4 gilt in ℝ die Lösung L = {−2, 2}, in ℕ nur L = {2}. ∅ bedeutet keine Lösung.',`
Welche Menge legt die erlaubten Werte fest?||Grundmenge G;Lösungsmenge L|Was legst du vor dem Rechnen fest?|Zuerst wählst du G. Danach suchst du darin die Lösungen.
Welche Schreibweise passt?|x = 5,    G = ℝ|L = {5};L = ∅;L = ℝ|Genau ein Wert ist gesucht.|Geschweifte Klammern fassen die Lösungen zu einer Menge zusammen.
Welche Werte gehören zu L?|x² = 4,    G = ℝ|+−2;2;4;−4|Prüfe beide Vorzeichen.|(−2)² = 4 und 2² = 4.
Was bleibt nach dem Wechsel von G?|x² = 4,    G = ℕ|L = {2};L = {−2, 2};L = ∅|Prüfe, ob −2 erlaubt ist.|Nur die positive Lösung gehört zu ℕ.
Wie viele Lösungen gibt es?|2x = 3,    G = ℤ|0|Teile 3 durch 2 und prüfe die Menge.|1,5 ist keine ganze Zahl. L = ∅.
Wähle die richtige Lösungsmenge.|3x = 0,    G = ℕ₀|{0};∅;ℕ₀|Darfst du 0 einsetzen?|0 ist erlaubt und erfüllt die Gleichung. {0} enthält ein Element.
Welche Werte passen?|x² < 5,    G = ℤ|+−2;−1;0;1;2;3;−3|Teste die Quadrate bis 9.|0² = 0, (±1)² = 1 und (±2)² = 4 sind kleiner als 5. Ab einem Betrag von 3 ist das Quadrat mindestens 9.
Bestimme L.|x² = 2,    G = ℚ|∅;{√2};{−√2, √2}|Sind die beiden Wurzeln rational?|Beide reellen Lösungen sind irrational. In ℚ bleibt die Menge leer.`],
['Im Gleichgewicht','Leicht','Addiere oder subtrahiere auf beiden Seiten denselben Term. Multipliziere oder dividiere beide Seiten mit derselben Zahl ausser 0. Solche Äquivalenzumformungen erhalten L. Ab hier gilt ohne weitere Angabe G = ℝ.',`
Wie entfernst du links die 5, ohne die Lösungsmenge zu ändern?|x + 5 = 12|Beidseits −5;Nur links −5;Beidseits +5|Die Gegenoperation zu +5 ist −5.|x + 5 − 5 = 12 − 5 ergibt x = 7.
Löse nach x auf.|x − 8 = 3|11|Addiere 8 auf beiden Seiten.|x = 3 + 8 = 11.
Was ergibt x?|−4x = 20|-5|Teile durch den Koeffizienten samt Vorzeichen.|20 geteilt durch −4 ergibt −5.
Finde x.|x/3 + 2 = 7|15|Entferne erst die 2.|x/3 = 5, also x = 15.
Bringe die Zeilen in die richtige Reihenfolge. Beginne mit der Ausgangsgleichung.|5x − 2 = 3x + 10|>5x − 2 = 3x + 10;2x − 2 = 10;2x = 12;x = 6|Subtrahiere zuerst 3x.|Mit −3x, +2 und anschliessend Division durch 2 erhältst du 6.
Welche Zeile hat eine andere Lösungsmenge als die Ausgangsgleichung?|7x + 4 = 2x − 6|5x = −2;5x + 4 = −6;x = −2|Ziehe von −6 die 4 ab.|−6 − 4 = −10. Richtig ist 5x = −10 und damit x = −2.
Gib x als Bruch oder Dezimalzahl an.|6x + 1 = 4|1/2|Subtrahiere 1.|6x = 3 ergibt x = 3/6 = 1/2.
Löse die Gleichung.|4 − 3x = 2x + 19|-3|Bringe die x-Terme nach links.|−5x = 15. Teile durch −5 und prüfe mit 4 + 9 = −6 + 19.`],
['Klammern knacken','Mittel','Verteile den Faktor auf jedes Glied. Bei −(a − b) wechseln beide Vorzeichen. Auch wenn x² auftaucht, kann es sich auf beiden Seiten aufheben.',`
Multipliziere aus.|3(2x − 4)|6x − 12;6x − 4;6x + 12|Beide Glieder mal 3.|3 · 2x = 6x und 3 · (−4) = −12.
Löse die Minusklammer auf.|−(2x − 7)|−2x + 7;−2x − 7;2x + 7|Stell dir den Faktor −1 vor.|−1 · (−7) = +7.
Welcher Faktor steht nach dem Ausmultiplizieren vor x²?|2x(3 − x)|-2|Multipliziere 2x mit −x.|6x − 2x² hat den Koeffizienten −2 vor x².
Welche rechte Seite ist korrekt?|80 − x(2x + 4)|80 − 2x² − 4x;80 − 2x² + 4x;80 − 2x − 4|Der Faktor ist −x.|Auch die 4 wird mit −x multipliziert.
Was addierst du beidseits, damit die Quadrate verschwinden?|6x − 2x² = 80 − 2x² − 4x|2x²;−2x²;2x|Suche das Gegenstück zu −2x².|Übrig bleibt 6x = 80 − 4x.
Ergänze den fehlenden Faktor.|6x = 80 − 4x   ⇒   □x = 80|10|Addiere 4x auf beiden Seiten.|6x + 4x = 10x.
Löse das Beispiel aus dem Heft.|2x(3 − x) = 80 − x(2x + 4)|8|Nach dem Ausmultiplizieren fallen die Quadrate weg.|6x = 80 − 4x führt zu 10x = 80. Probe mit 8 ergibt beidseits −80.
Übertrage den Trick auf diese Gleichung.|3x(2 − x) = 28 − x(3x + 2)|7/2|Beseitige −3x² auf beiden Seiten.|6x = 28 − 2x, also 8x = 28 und x = 3,5.`],
['Brüche auflösen','Mittel','Suche das kleinste gemeinsame Vielfache der Nenner. Multipliziere jedes Glied damit, auch ganze Zahlen. Setze bei einem Minus vor dem Bruch den ganzen Zähler in Klammern.',`
Was ist der kleinste gemeinsame Nenner?|x/3 + x/2|6|Suche das kleinste positive gemeinsame Vielfache.|6 = 2 · 3 ist durch beide Nenner teilbar.
Was bleibt nach dem Kürzen?|6 · (4x − 1)/3|2(4x − 1);8x − 1;3(4x − 1)|Teile 6 durch 3.|Der Faktor 2 gilt für den ganzen Zähler.
Löse die Klammer nach dem Kürzen auf.|−6 · (2x + 1)/6|−2x − 1;−2x + 1;2x − 1|Das Minus bleibt vor dem ganzen Zähler.|−(2x + 1) ergibt −2x − 1.
Multipliziere mit 6. Welcher konstante Term bleibt nach dem Zusammenfassen?| (x + 1)/2 − 1|-3|Auch die einzelne −1 wird mit 6 multipliziert.|3(x + 1) − 6 = 3x − 3.
Fasse zusammen. Welcher Faktor steht vor x?|8x − 2 − 2x − 1|6|Addiere die Koeffizienten 8 und −2.|6x − 3 ist die vereinfachte Form.
Ordne den Rechenweg von der längsten Zeile bis zur Lösung.||>8x − 2 − 2x − 1 = 3x + 3 − 6;6x − 3 = 3x − 3;3x = 0;x = 0|Fasse zuerst auf jeder Seite zusammen.|Addiere 3 und subtrahiere 3x. Division durch 3 liefert 0.
Löse das Bruchbeispiel aus dem Heft.|(4x − 1)/3 − (2x + 1)/6 = (x + 1)/2 − 1|0|Multipliziere mit 6 und achte auf die Minusklammer.|2(4x − 1) − (2x + 1) = 3(x + 1) − 6. Damit 6x − 3 = 3x − 3 und L = {0}.
Finde x ohne Zwischenschritte als Vorgabe.|(3x − 2)/4 − (x + 1)/6 = (x − 1)/3|4/3|Multipliziere mit 12.|9x − 6 − 2x − 2 = 4x − 4. Also 3x = 4 und x = 4/3.`],
['Binomische Formeln','Schwierig','(a + b)² = a² + 2ab + b² und (a − b)² = a² − 2ab + b². Bei (a + b)(a − b) = a² − b² heben sich die gemischten Terme auf.',`
Ergänze den mittleren Koeffizienten.|(x + 4)² = x² + □x + 16|8|Berechne 2 · 1 · 4.|Der mittlere Term ist 2 · x · 4 = 8x.
Wähle die korrekte Entwicklung.|(5x − 1)²|25x² − 10x + 1;25x² − 1;5x² − 10x + 1|Quadriere auch die 5.|Der Mittelterm ist −2 · 5x · 1. Das letzte Quadrat ist positiv.
Wo verschwindet der lineare Term?|| (3x + 2)(3x − 2);(3x + 2)²;(3x − 2)²|Suche entgegengesetzte Vorzeichen in den Faktoren.|+6x und −6x heben sich auf. Es bleibt 9x² − 4.
Löse zuerst die innere Klammer auf.|10x − 3(x − 4)|7x + 12;7x − 12;13x − 12|−3 trifft auch auf −4.|10x − 3x + 12 ergibt 7x + 12.
Mit welchem Vorzeichen erscheint 12x?|−x[10x − 3(x − 4)]|Negativ;Positiv|Multipliziere 7x + 12 mit −x.|Es entsteht −7x² − 12x.
Ergänze den Koeffizienten samt Vorzeichen.|25x² − 10x + 1 − 7x² − 12x = 18x² + □x + 1|-22|Fasse nur die linearen Terme zusammen.|−10x − 12x = −22x.
Löse das Beispiel aus dem Heft.|(5x − 1)² − x[10x − 3(x − 4)] = 18x² − 21|1|Vereinfache die eckige Klammer zu 7x + 12.|18x² − 22x + 1 = 18x² − 21. Damit −22x = −22 und x = 1.
Kombiniere zwei binomische Formeln.|(2x − 3)² − (2x + 1)(2x − 1) = 16|-1/2|Das Produkt rechts vom Minus ist eine Differenz von Quadraten.|4x² − 12x + 9 − 4x² + 1 = 16. Daraus folgt −12x = 6, also x = −1/2.`],
['Spezialfälle','Schwierig','Verschwindet x, prüfe die übrig gebliebene Aussage. Für 0 = 0 gilt L = G, für 0 = 4 gilt L = ∅. Bleibt dagegen 3x = 0, ist genau x = 0 eine Lösung in ℝ.',`
Welche Lösungsmenge passt zur letzten Zeile?|0 = 0|ℝ;{0};∅|Kommt x noch vor?|Die Gleichheit stimmt für jedes reelle x.
Was bedeutet diese letzte Zeile?|4 = 12|Keine Lösung;Genau eine Lösung;Alle reellen Zahlen lösen die Gleichung|Kann die Wahl von x noch etwas ändern?|Die Aussage ist unabhängig von x falsch.
Welche Gleichungen gelten für jedes x?||+2(x + 1) = 2x + 2;x − x = 0;2x = 0;x + 1 = x|Vereinfache beide Seiten.|Die Gleichungen 2(x + 1) = 2x + 2 und x − x = 0 ergeben jeweils 0 = 0, wenn du die rechte Seite abziehst.
Bestimme L für Heftbeispiel A.|4(3x − 6) = 6(2x − 4)|ℝ;∅;{2}|Multipliziere auf beiden Seiten aus.|Links wie rechts steht 12x − 24. Also L = G.
Bestimme L für Heftbeispiel B.|3x + 4 = 2(6 − x) + 5x|∅;ℝ;{0};{4}|Fasse rechts −2x und 5x zusammen.|3x + 4 = 12 + 3x führt zum Widerspruch 4 = 12.
Was ändert die Grundmenge?|2(x − 1) = 2x − 2   ·   G = ℤ|L = ℤ;L = ℝ;L = ∅|Alle erlaubten Zahlen passen.|Die Identität gilt für ganz G. Hier sind nur ganze Zahlen erlaubt.
Für welches a gilt die Gleichung für jedes x?|3(x + a) = 3x − 12|-4|Vergleiche die konstanten Terme.|3a = −12. Für a = −4 stimmen beide Seiten überein.
Für welches a gibt es keine Lösung?|a(x − 2) = 5x + 3|5|Die x-Koeffizienten müssen gleich sein.|Bei a = 5 bleibt −10 = 3. Für alle anderen a ist (a − 5)x = 3 + 2a eindeutig lösbar.`],
['Gipfelprüfung','Sehr schwierig','Beim Quadrieren oder Multiplizieren mit einem Term, der null werden kann, können Scheinlösungen entstehen. Division durch einen solchen Term kann Lösungen verlieren. Prüfe zuerst die Definitionsmenge D, behandle Nullfälle separat und setze Kandidaten ins Original ein.',`
Welche Schritte erhalten bei jeder Gleichung über ℝ mit überall definierten Termen die Lösungsmenge?||+Beidseits 3x abziehen;Beidseits durch −2 teilen;Beidseits quadrieren;Beidseits mit 0 multiplizieren|Welche Schritte kannst du immer rückgängig machen?|Du kannst 3x wieder addieren und mit −2 zurückmultiplizieren. Quadrieren macht aus x = 1 die Gleichung x² = 1, die auch −1 erfüllt. Multiplikation mit 0 ergibt 0 = 0 für jedes x.
Welche Scheinlösung entsteht durch Quadrieren?|x = −3   ⇒   x² = 9|3|Teste beide Wurzeln im Original.|+3 erfüllt nur die quadrierte Gleichung.
Welcher Wert geht verloren, wenn du direkt durch x teilst?|x² = 5x|0|Wann darfst du nicht durch x teilen?|x(x − 5) = 0 liefert 0 und 5. Nur für x ≠ 0 darfst du durch x teilen. Dann bleibt x = 5. Den Fall x = 0 musst du separat prüfen.
Welcher Wert ist von Anfang an ausgeschlossen?|(x² − 9)/(x − 3) = 6|3|Setze den Nenner gleich null.|Bei x = 3 ist der Bruch nicht definiert.
Bestimme die tatsächliche Lösungsmenge.|(x² − 9)/(x − 3) = 6|∅;{3};{−3, 3};ℝ|Kürze erst nach der Einschränkung x ≠ 3.|Für x ≠ 3 darfst du (x − 3) kürzen. Es bleibt x + 3 = 6. Der einzige Kandidat x = 3 ist ausgeschlossen.
Welche Kandidaten bestehen die Probe?|√(x + 2) = x|Nur 2;Nur −1;−1 und 2;Keiner|Quadrieren liefert (x − 2)(x + 1) = 0.|√4 = 2 stimmt. Bei x = −1 ist links √1 = 1, rechts steht −1. Die beiden Seiten sind verschieden.
Für welche a hat die Gleichung genau eine Lösung?|a²x = ax + a|Alle a ausser 0 und 1;Nur 0;Nur 1;Alle a ausser 1|Forme zu a(a − 1)x = a um.|Für a = 0 bleibt 0 = 0, für a = 1 der Widerspruch 0 = 1. Sonst ist x = 1/(a − 1).
Für welches a ist die Lösungsmenge leer?| (x² − a²)/(x − a) = 8|4|Kürze für x ≠ a. Wann fällt die einzige rechnerische Lösung mit a zusammen?|x + a = 8 liefert x = 8 − a. Genau bei 8 − a = a, also a = 4, ist dieser Wert ausgeschlossen.`]
]
const wege={
38:[
['Klammern auf beiden Seiten auflösen','6x − 2x² = 80 − 2x² − 4x'],
['Auf beiden Seiten 2x² addieren','6x = 80 − 4x'],
['Auf beiden Seiten 4x addieren','10x = 80'],
['Beide Seiten durch 10 teilen','x = 8']],
46:[
['Jedes Glied mit 6 multiplizieren','2(4x − 1) − (2x + 1) = 3(x + 1) − 6'],
['Minus vor der Klammer auf beide Glieder anwenden','8x − 2 − 2x − 1 = 3x + 3 − 6'],
['Auf jeder Seite zusammenfassen','6x − 3 = 3x − 3'],
['Beidseits 3 addieren und 3x subtrahieren','3x = 0'],
['Durch 3 teilen. Null ist hier eine Lösung.','L = {0}']],
54:[
['Innere Klammer ausmultiplizieren','10x − 3(x − 4) = 7x + 12'],
['Die zweite binomische Formel einsetzen','25x² − 10x + 1 − x(7x + 12) = 18x² − 21'],
['Mit −x ausmultiplizieren','25x² − 10x + 1 − 7x² − 12x = 18x² − 21'],
['Gleichartige Terme zusammenfassen','18x² − 22x + 1 = 18x² − 21'],
['Beidseits 18x² und 1 abziehen','−22x = −22'],
['Durch −22 teilen','x = 1']],
59:[
['Beide Klammern ausmultiplizieren','12x − 24 = 12x − 24'],
['Beidseits 12x abziehen und 24 addieren','0 = 0'],
['Die Gleichheit stimmt unabhängig von x.','L = ℝ']],
60:[
['Die 2 auf beide Glieder verteilen','3x + 4 = 12 − 2x + 5x'],
['Rechts zusammenfassen','3x + 4 = 12 + 3x'],
['Auf beiden Seiten 3x abziehen','4 = 12'],
['Diese Gleichheit ist falsch. Kein x kann sie erfüllen.','L = ∅']],
71:[
['Den Nenner prüfen. Der Bruch verlangt','x ≠ a'],
['Die dritte binomische Formel einsetzen','(x − a)(x + a)/(x − a) = 8'],
['Für erlaubte x kürzen und nach x auflösen','x + a = 8   ⇒   x = 8 − a'],
['Die Lösung fällt weg, wenn sie dem verbotenen Wert entspricht.','8 − a = a   ⇒   8 = 2a   ⇒   a = 4']]
}
