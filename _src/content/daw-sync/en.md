# TempoScope — Connecting to your DAW

## Pick your DAW — what to use
| DAW | Ableton Link | MIDI Clock (app → DAW) | MTC (app → DAW) | Status |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | Confirmed |
| Logic Pro | ○ (10.7.5 and later) | ✕ not received | ○ | 〔12/10〕 |
| Pro Tools | ○ (2020.9 and later) | ✕ not received | ○ | 〔12/10〕 |
| Studio One / Studio Pro | — | ✕ not received | ○ | 〔12/10〕 |
| Cubase | — | ✕ not received | ○ | Not yet confirmed |
| Bitwig Studio | ○ | ○ | — | Not yet confirmed |

## Common step — connecting your iPhone to your Mac (MIDI Clock, MTC)
1. Connect the iPhone to the Mac with a USB cable.
2. On the Mac, open Audio MIDI Setup → Window → Show MIDI Studio → click the iPhone icon and choose “Enable”. 〔12/13 아이폰 실기에서 단계 확인〕
3. TempoScope for Mac doesn’t need this step. “TempoScope Clock” appears in your DAW right away.

## Ableton Live ✅
**Ableton Link (free)**
1. Live: Settings → Link, Tempo & MIDI → turn Link on. If a “LINK” button appears in the top bar, click it.
2. TempoScope: Metronome settings → turn on “Ableton Link”. Both must be on the same Wi-Fi (on a single Mac, the same Mac works too).
3. Change the tempo in either one and the other follows.

**Send MIDI Clock (Pro) — Live follows the app**
1. TempoScope: turn on “Send MIDI Clock”.
2. Live: Settings → Link, Tempo & MIDI → in the MIDI Ports list, find the input “TempoScope Clock” (or your iPhone’s name) and turn on **Sync**.
3. Turn on “EXT” in Live’s top bar. When you play in the app, Live starts along with it.
- If you restart, Live returns to the starting position.

**Follow DAW clock (Pro) — the app follows Live**
1. Live: in the MIDI Ports list, find the output “TempoScope Clock In” and turn on **Sync**.
2. TempoScope: turn on “Follow DAW clock” → when “Waiting for clock” appears, play in Live.

## Logic Pro 〔12/10〕
- It doesn’t receive MIDI clock. Use **Ableton Link** or **MTC**.
- MTC: in Logic’s synchronization settings, set it to receive MTC and choose “TempoScope Clock” as the input. 〔메뉴 이름 12/10 화면 확인〕
- Match Logic’s tempo and frame rate to TempoScope (MTC sends position only).

## Pro Tools 〔12/10〕
- It doesn’t receive MIDI clock. Use **Ableton Link** or **MTC**.
- MTC: in the Session/Synchronization settings, choose “TempoScope Clock” as the MTC input and turn on Online. 〔12/10 화면 확인〕

## Studio One / Studio Pro 〔12/10〕
- It doesn’t receive MIDI clock. Use **MTC**.
- MTC: in Settings, add “TempoScope Clock” under External Devices and set it to receive MTC; then turn on external sync in the Song’s synchronization settings. 〔12/10 화면 확인〕

## Good to know
- Changing the tempo during playback can shift the bar position on the receiving side. To change tempo, stop and then play again.
- MIDI clock doesn’t carry the time signature. If your tempo map mixes 3/4 and 6/8, enter the same time signatures in your DAW.
- MIDI Clock is off while Ableton Link is on.
- Changing MTC settings during playback restarts from the beginning.
