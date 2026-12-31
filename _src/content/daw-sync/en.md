# TempoScope — Connecting to your DAW

## Pick your DAW — what to use
| DAW | Ableton Link | MIDI Clock (app → DAW) | MTC (app → DAW) | Follow DAW clock (DAW → app) | Status |
|---|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | ○ | Confirmed |
| Logic Pro | ○ (10.7.5 and later) · [per public sources](https://support.apple.com/en-us/106014) | ✕ not received | ○ | ○ | Confirmed (MTC · follow) |
| Pro Tools | ○ (2020.9 and later) · [per public sources](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ not received | ○ | ○ | Confirmed (follow) |
| Studio One / Studio Pro | — | ✕ not received · [per public sources](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | ○ | Confirmed (follow) |
| Cubase | ○(Cubase Pro 16) · [per public sources](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/synchronization/synchronization_ableton_link_c.html) | ✕ not received · [per public sources](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/settings_dialog/settings_dialog_transport_external_sync_sources_tab_r.html) | ○ | Not yet confirmed | Not yet confirmed |
| Bitwig Studio | ○ | ○ | — | ○ | Confirmed (follow) |

## Common step — connecting your iPhone to your Mac (MIDI Clock, MTC)
1. Connect the iPhone to the Mac with a USB cable.
2. On the Mac, open Audio MIDI Setup → Window → Show iOS Device Browser → click “Enable” next to your iPhone. (Menu names may differ by macOS version.)
3. TempoScope for Mac doesn’t need this step. “TempoScope Clock” appears in your DAW right away.

## Ableton Live ✅
**Ableton Link (free)**
1. Live: Settings → Link, Tempo & MIDI → turn Link on. If a “LINK” button appears in the top bar, click it.
2. TempoScope: Metronome → turn on “Ableton Link”. Both must be on the same Wi-Fi (on a single Mac, the same Mac works too).
3. Change the tempo in either one and the other follows.

**Send MIDI Clock (Pro) — Live follows the app**
1. TempoScope: turn on “Send MIDI Clock”.
2. Live: Settings → Link, Tempo & MIDI → in the MIDI Ports list, find the input “TempoScope Clock” (or your iPhone’s name) and turn on **Sync**.
3. Turn on “EXT” in Live’s top bar. When you play in the app, Live starts along with it.
- If you restart, Live returns to the starting position.

**Follow DAW clock (Pro) — the app follows Live**
1. Live: in the MIDI Ports list, find the output “TempoScope Clock In” and turn on **Sync**.
2. TempoScope: turn on “Follow DAW clock” → when “Waiting for clock” appears, play in Live.

## Logic Pro
- It doesn’t receive MIDI clock. Use **Ableton Link** or **MTC**.
- MTC: in File > Project Settings > Synchronization > General, set “Sync Mode” to MTC and turn on “Auto enable external sync and Tap Tempo”. You don’t need to choose an input port. In TempoScope, turn on “Send MIDI Clock”, “Also send MTC (timecode)” and “Start the first beat at 01:00:00:00” (bar 1 in Logic is 01:00:00:00). (Menu names are those of Logic in English.)
- Match Logic’s tempo and frame rate to TempoScope (MTC sends position only).
- Follow DAW clock (Pro, the app follows Logic): in File > Project Settings > Synchronization > MIDI, destination “TempoScope Clock In”, check “Clock”. In TempoScope, turn on “Follow DAW clock” and play in Logic. (Menu names are those of Logic in English.)

## Pro Tools
- It doesn’t receive MIDI clock. Use **Ableton Link** or **MTC**.
- MTC: in the Session/Synchronization settings, choose “TempoScope Clock” as the MTC input and turn on Online. (Menu names may differ by version.)
- Follow DAW clock (Pro, the app follows Pro Tools): in Setup > MIDI > MIDI Beat Clock…, check “TempoScope Clock In”. In TempoScope, turn on “Follow DAW clock” and play. To change tempo, turn off the Conductor track and use manual tempo.

## Studio One / Studio Pro
- It doesn’t receive MIDI clock. Use **MTC**.
- MTC: in Settings, add “TempoScope Clock” under External Devices and set it to receive MTC; then turn on external sync in the Song’s synchronization settings. (Menu names may differ by version.)
- Follow DAW clock (Pro, the app follows Studio Pro): in Settings > External Devices > Add > New Instrument, Send To “TempoScope Clock In”, “Send MIDI Clock” and “Use MIDI Clock Start” turned on. In TempoScope, turn on “Follow DAW clock” and play. Studio Pro doesn’t send the position, so play from bar 1. (English menu names of Studio Pro 8; may differ.)

## Bitwig Studio
- Follow DAW clock (Pro, the app follows Bitwig): in Settings > Synchronization > MIDI Sync (OUT), clock button of “TempoScope Clock In”, turn it on. In TempoScope, turn on “Follow DAW clock” and play. (Menu names may differ by version.)

## Good to know
- If you change the tempo while the app is playing and sending MIDI clock, it takes effect on the first beat of the next bar. You don’t need to stop (from version 1.8.1). In earlier versions, stop and play again. When the app follows your DAW (Follow DAW clock), you don’t need to stop: the received tempo updates right away, and the click lines up from the next bar once the tempo settles.
- MIDI clock doesn’t carry the time signature. If your tempo map mixes 3/4 and 6/8, enter the same time signatures in your DAW.
- MIDI Clock is off while Ableton Link is on.
- Changing MTC settings during playback restarts from the beginning.
