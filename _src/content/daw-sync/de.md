# TempoScope — Verbindung mit deiner DAW

## Erst auswählen — was du für deine DAW brauchst
| DAW | Ableton Link | MIDI-Clock (App → DAW) | MTC (App → DAW) | Status |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | Bestätigt |
| Logic Pro | ○ (ab 10.7.5) | ✕ wird nicht empfangen | ○ | 〔12/10〕 |
| Pro Tools | ○ (ab 2020.9) | ✕ wird nicht empfangen | ○ | 〔12/10〕 |
| Studio One / Studio Pro | — | ✕ wird nicht empfangen | ○ | 〔12/10〕 |
| Cubase | — | ✕ wird nicht empfangen | ○ | Noch nicht bestätigt |
| Bitwig Studio | ○ | ○ | — | Noch nicht bestätigt |

## Gemeinsam — iPhone mit dem Mac verbinden (MIDI-Clock, MTC)
1. Verbinde das iPhone per USB mit dem Mac.
2. Öffne am Mac das „Audio-MIDI-Setup“ → Window → Show MIDI Studio → klicke auf das iPhone-Symbol und wähle „Enable“. 〔12/13 아이폰 실기에서 단계 확인〕
3. TempoScope für Mac braucht diesen Schritt nicht. „TempoScope Clock“ erscheint direkt in deiner DAW.

## Ableton Live ✅
**Ableton Link (kostenlos)**
1. Live: Settings → Link, Tempo & MIDI → Link einschalten. Wenn oben in der Leiste die Schaltfläche „LINK“ erscheint, klicke darauf.
2. TempoScope: Metronom-Einstellungen → „Ableton Link“ einschalten. Beide müssen im selben WLAN sein (auf demselben Mac geht es auch).
3. Änderst du das Tempo in einem von beiden, folgt das andere.

**MIDI-Clock senden (Pro) — Live folgt der App**
1. TempoScope: „MIDI-Clock senden“ einschalten.
2. Live: Settings → Link, Tempo & MIDI → in der Zeile des MIDI-Port-Eingangs „TempoScope Clock“ (beim iPhone: der Name des iPhones) **Sync** einschalten.
3. „EXT“ in der oberen Leiste von Live einschalten. Wenn du in der App abspielst, startet Live mit.
- Beim Neustart springt Live an den Anfang zurück.

**DAW-Clock folgen (Pro) — die App folgt Live**
1. Live: In der Zeile des MIDI-Port-Ausgangs „TempoScope Clock In“ **Sync** einschalten.
2. TempoScope: „DAW-Clock folgen“ einschalten → sobald „Warte auf Clock“ erscheint, in Live abspielen.

## Logic Pro 〔12/10〕
- MIDI-Clock wird nicht empfangen. Nutze **Ableton Link** oder **MTC**.
- MTC: In den Synchronisationseinstellungen von Logic den MTC-Empfang einstellen und als Eingang „TempoScope Clock“ wählen. 〔메뉴 이름 12/10 화면 확인〕
- Stelle Tempo und Bildrate in Logic wie in TempoScope ein (MTC überträgt nur die Position).

## Pro Tools 〔12/10〕
- MIDI-Clock wird nicht empfangen. Nutze **Ableton Link** oder **MTC**.
- MTC: In den Session-/Synchronization-Einstellungen „TempoScope Clock“ als MTC-Eingang wählen und Online einschalten. 〔12/10 화면 확인〕

## Studio One / Studio Pro 〔12/10〕
- MIDI-Clock wird nicht empfangen. Nutze **MTC**.
- MTC: Unter Settings „TempoScope Clock“ bei External Devices hinzufügen und auf MTC-Empfang stellen, dann in den Synchronisationseinstellungen des Songs die externe Synchronisation einschalten. 〔12/10 화면 확인〕

## Gut zu wissen
- Wird das Tempo während der Wiedergabe geändert, kann sich die Taktposition beim Empfänger verschieben. Zum Ändern lieber stoppen und neu starten.
- Die Taktart steckt nicht in der MIDI-Clock. Mischt deine Tempospur 3/4 und 6/8, trage dieselben Taktarten auch in deiner DAW ein.
- MIDI-Clock ist aus, solange Ableton Link an ist.
- Wenn du die MTC-Einstellungen während der Wiedergabe änderst, beginnt sie von vorn.
