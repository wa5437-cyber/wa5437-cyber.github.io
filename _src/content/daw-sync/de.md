# TempoScope — Verbindung mit deiner DAW

## Erst auswählen — was du für deine DAW brauchst
| DAW | Ableton Link | MIDI-Clock (App → DAW) | MTC (App → DAW) | DAW-Clock folgen (DAW → App) | Status |
|---|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | ○ | Bestätigt |
| Logic Pro | ○ (ab 10.7.5) · [laut öffentlichen Quellen](https://support.apple.com/en-us/106014) | ✕ wird nicht empfangen | ○ | ○ | Bestätigt (MTC · folgen) |
| Pro Tools | ○ (ab 2020.9) · [laut öffentlichen Quellen](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ wird nicht empfangen | ○ | ○ | Bestätigt (folgen) |
| Studio One / Studio Pro | — | ✕ wird nicht empfangen · [laut öffentlichen Quellen](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | ○ | Bestätigt (folgen) |
| Cubase | ○(Cubase Pro 16) · [laut öffentlichen Quellen](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/synchronization/synchronization_ableton_link_c.html) | ✕ wird nicht empfangen · [laut öffentlichen Quellen](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/settings_dialog/settings_dialog_transport_external_sync_sources_tab_r.html) | ○ | Noch nicht bestätigt | Noch nicht bestätigt |
| Bitwig Studio | ○ | ○ | — | ○ | Bestätigt (folgen) |

## Gemeinsam — iPhone mit dem Mac verbinden (MIDI-Clock, MTC)
1. Verbinde das iPhone per USB mit dem Mac.
2. Öffne am Mac das „Audio-MIDI-Setup“ → Fenster → iOS-Gerätebrowser einblenden → klicke neben deinem iPhone auf „Aktivieren“. (Menünamen können je nach macOS-Version abweichen.)
3. TempoScope für Mac braucht diesen Schritt nicht. „TempoScope Clock“ erscheint direkt in deiner DAW.

## Ableton Live ✅
**Ableton Link (kostenlos)**
1. Live: Settings → Link, Tempo & MIDI → Link einschalten. Wenn oben in der Leiste die Schaltfläche „LINK“ erscheint, klicke darauf.
2. TempoScope: Metronom → „Ableton Link“ einschalten. Beide müssen im selben WLAN sein (auf demselben Mac geht es auch).
3. Änderst du das Tempo in einem von beiden, folgt das andere.

**MIDI-Clock senden (Pro) — Live folgt der App**
1. TempoScope: „MIDI-Clock senden“ einschalten.
2. Live: Settings → Link, Tempo & MIDI → in der Zeile des MIDI-Port-Eingangs „TempoScope Clock“ (beim iPhone: der Name des iPhones) **Sync** einschalten.
3. „EXT“ in der oberen Leiste von Live einschalten. Wenn du in der App abspielst, startet Live mit.
- Beim Neustart springt Live an den Anfang zurück.

**DAW-Clock folgen (Pro) — die App folgt Live**
1. Live: In der Zeile des MIDI-Port-Ausgangs „TempoScope Clock In“ **Sync** einschalten.
2. TempoScope: „DAW-Clock folgen“ einschalten → sobald „Warte auf Clock“ erscheint, in Live abspielen.

## Logic Pro
- MIDI-Clock wird nicht empfangen. Nutze **Ableton Link** oder **MTC**.
- MTC: Unter File > Project Settings > Synchronization > General „Sync Mode“ auf MTC stellen und „Auto enable external sync and Tap Tempo“ einschalten. Einen Eingangsport musst du nicht wählen. In TempoScope „MIDI-Clock senden“, „Auch MTC (Timecode) senden“ und „Erster Schlag bei 01:00:00:00“ einschalten (Takt 1 in Logic ist 01:00:00:00). (Menünamen aus der englischen Logic-Version.)
- Stelle Tempo und Bildrate in Logic wie in TempoScope ein (MTC überträgt nur die Position).
- DAW-Clock folgen (Pro, die App folgt Logic): File > Project Settings > Synchronization > MIDI, destination “TempoScope Clock In”, check “Clock”. In TempoScope „DAW-Clock folgen“ einschalten und in Logic abspielen. (Menünamen aus der englischen Logic-Version.)

## Pro Tools
- MIDI-Clock wird nicht empfangen. Nutze **Ableton Link** oder **MTC**.
- MTC: In den Session-/Synchronization-Einstellungen „TempoScope Clock“ als MTC-Eingang wählen und Online einschalten. (Menünamen können je nach Version abweichen.)
- DAW-Clock folgen (Pro, die App folgt Pro Tools): Setup > MIDI > MIDI Beat Clock…, check “TempoScope Clock In”. In TempoScope „DAW-Clock folgen“ einschalten und abspielen. Zum Tempowechsel die Conductor-Spur ausschalten und manuelles Tempo nutzen.

## Studio One / Studio Pro
- MIDI-Clock wird nicht empfangen. Nutze **MTC**.
- MTC: Unter Settings „TempoScope Clock“ bei External Devices hinzufügen und auf MTC-Empfang stellen, dann in den Synchronisationseinstellungen des Songs die externe Synchronisation einschalten. (Menünamen können je nach Version abweichen.)
- DAW-Clock folgen (Pro, die App folgt Studio Pro): Settings > External Devices > Add > New Instrument, Send To “TempoScope Clock In”, “Send MIDI Clock” and “Use MIDI Clock Start” einschalten. In TempoScope „DAW-Clock folgen“ einschalten und abspielen. Studio Pro sendet keine Position – ab Takt 1 abspielen. (Englische Menünamen von Studio Pro 8; können abweichen.)

## Bitwig Studio
- DAW-Clock folgen (Pro, die App folgt Bitwig): Settings > Synchronization > MIDI Sync (OUT), clock button of “TempoScope Clock In” einschalten. In TempoScope „DAW-Clock folgen“ einschalten und abspielen. (Menünamen können je nach Version abweichen.)

## Gut zu wissen
- Änderst du das Tempo, während die App abspielt und MIDI-Clock sendet, gilt es ab dem ersten Schlag des nächsten Takts. Du musst die Wiedergabe nicht stoppen (ab Version 1.8.1). In früheren Versionen stoppst du und startest neu. Folgt die App deiner DAW („DAW-Clock folgen“), musst du nicht stoppen: Das empfangene Tempo wird sofort angezeigt, der Klick richtet sich ab dem nächsten Takt aus, sobald das Tempo stabil ist.
- Die Taktart steckt nicht in der MIDI-Clock. Mischt deine Tempospur 3/4 und 6/8, trage dieselben Taktarten auch in deiner DAW ein.
- MIDI-Clock ist aus, solange Ableton Link an ist.
- Wenn du die MTC-Einstellungen während der Wiedergabe änderst, beginnt sie von vorn.
