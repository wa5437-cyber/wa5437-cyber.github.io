# TempoScope — Conectar con tu DAW

## Elige primero — qué usar con tu DAW
| DAW | Ableton Link | Reloj MIDI (app → DAW) | MTC (app → DAW) | Seguir el reloj del DAW (DAW → app) | Estado |
|---|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | ○ | Confirmado |
| Logic Pro | ○ (desde 10.7.5) · [según fuentes públicas](https://support.apple.com/en-us/106014) | ✕ no lo recibe | ○ | ○ | Confirmado (MTC · seguir) |
| Pro Tools | ○ (desde 2020.9) · [según fuentes públicas](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ no lo recibe | ○ | ○ | Confirmado (seguir) |
| Studio One / Studio Pro | — | ✕ no lo recibe · [según fuentes públicas](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | ○ | Confirmado (seguir) |
| Cubase | ○(Cubase Pro 16) · [según fuentes públicas](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/synchronization/synchronization_ableton_link_c.html) | ✕ no lo recibe · [según fuentes públicas](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/settings_dialog/settings_dialog_transport_external_sync_sources_tab_r.html) | ○ | Aún sin confirmar | Aún sin confirmar |
| Bitwig Studio | ○ | ○ | — | ○ | Confirmado (seguir) |

## Paso común — conectar el iPhone al Mac (reloj MIDI, MTC)
1. Conecta el iPhone al Mac por USB.
2. En el Mac, abre «Configuración de Audio MIDI» → Ventana → Mostrar explorador de dispositivos iOS → haz clic en «Activar» junto a tu iPhone. (Los nombres de menú pueden variar según la versión de macOS.)
3. TempoScope para Mac no necesita este paso. «TempoScope Clock» aparece directamente en tu DAW.

## Ableton Live ✅
**Ableton Link (gratis)**
1. Live: Settings → Link, Tempo & MIDI → activa Link. Si aparece el botón «LINK» en la barra superior, púlsalo.
2. TempoScope: Metrónomo → activa «Ableton Link». Ambos deben estar en la misma red Wi-Fi (en un solo Mac también sirve).
3. Si cambias el tempo en uno de los dos, el otro lo sigue.

**Enviar reloj MIDI (Pro) — Live sigue a la app**
1. TempoScope: activa «Enviar reloj MIDI».
2. Live: Settings → Link, Tempo & MIDI → en la fila de la entrada de puerto MIDI «TempoScope Clock» (en iPhone, el nombre del iPhone), activa **Sync**.
3. Activa «EXT» en la barra superior de Live. Al reproducir en la app, Live arranca a la vez.
- Si reinicias, Live vuelve a la posición inicial.

**Seguir el reloj del DAW (Pro) — la app sigue a Live**
1. Live: en la fila de la salida de puerto MIDI «TempoScope Clock In», activa **Sync**.
2. TempoScope: activa «Seguir el reloj del DAW» → cuando aparezca «Esperando reloj», reproduce en Live.

## Logic Pro
- No recibe reloj MIDI. Usa **Ableton Link** o **MTC**.
- MTC: en File > Project Settings > Synchronization > General, pon «Sync Mode» en MTC y activa «Auto enable external sync and Tap Tempo». No hace falta elegir un puerto de entrada. En TempoScope, activa «Enviar reloj MIDI», «Enviar también MTC (código de tiempo)» y «Primer pulso en 01:00:00:00» (el compás 1 de Logic es 01:00:00:00). (Los nombres de menú son los de Logic en inglés.)
- Ajusta el tempo y la velocidad de fotogramas de Logic igual que en TempoScope (el MTC solo envía la posición).
- Seguir el reloj del DAW (Pro, la app sigue a Logic): en File > Project Settings > Synchronization > MIDI, destination “TempoScope Clock In”, check “Clock”. En TempoScope, activa «Seguir el reloj del DAW» y reproduce en Logic. (Los nombres de menú son los de Logic en inglés.)

## Pro Tools
- No recibe reloj MIDI. Usa **Ableton Link** o **MTC**.
- MTC: en los ajustes de Session/Synchronization, elige «TempoScope Clock» como entrada MTC y activa Online. (Los nombres de menú pueden variar según la versión.)
- Seguir el reloj del DAW (Pro, la app sigue a Pro Tools): en Setup > MIDI > MIDI Beat Clock…, check “TempoScope Clock In”. En TempoScope, activa «Seguir el reloj del DAW» y reproduce. Para cambiar el tempo, desactiva la pista Conductor y usa tempo manual.

## Studio One / Studio Pro
- No recibe reloj MIDI. Usa **MTC**.
- MTC: en Settings, añade «TempoScope Clock» en External Devices y configúralo para recibir MTC; después activa la sincronización externa en los ajustes de sincronización del tema (Song). (Los nombres de menú pueden variar según la versión.)
- Seguir el reloj del DAW (Pro, la app sigue a Studio Pro): en Settings > External Devices > Add > New Instrument, Send To “TempoScope Clock In”, “Send MIDI Clock” and “Use MIDI Clock Start” activados. En TempoScope, activa «Seguir el reloj del DAW» y reproduce. Studio Pro no envía la posición: reproduce desde el compás 1. (Nombres de menú de Studio Pro 8 en inglés; pueden variar.)

## Bitwig Studio
- Seguir el reloj del DAW (Pro, la app sigue a Bitwig): en Settings > Synchronization > MIDI Sync (OUT), clock button of “TempoScope Clock In”, actívalo. En TempoScope, activa «Seguir el reloj del DAW» y reproduce. (Los nombres de menú pueden variar según la versión.)

## Conviene saber
- Si cambias el tempo mientras la app reproduce y envía reloj MIDI, se aplica desde el primer tiempo del compás siguiente. No hace falta detener la reproducción (desde la versión 1.8.1). En versiones anteriores, detén y vuelve a reproducir. Cuando la app sigue a tu DAW («Seguir el reloj del DAW»), no hace falta detener: el tempo recibido se actualiza al instante y el clic se alinea desde el compás siguiente cuando el tempo se estabiliza.
- El compás no va en el reloj MIDI. Si tu mapa de tempo mezcla 3/4 y 6/8, pon los mismos compases en tu DAW.
- El reloj MIDI se desactiva mientras Ableton Link está activado.
- Si cambias los ajustes de MTC durante la reproducción, se reinicia desde el principio.
