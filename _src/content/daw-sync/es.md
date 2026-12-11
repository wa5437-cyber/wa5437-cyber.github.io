# TempoScope — Conectar con tu DAW

## Elige primero — qué usar con tu DAW
| DAW | Ableton Link | Reloj MIDI (app → DAW) | MTC (app → DAW) | Estado |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | Confirmado |
| Logic Pro | ○ (desde 10.7.5) | ✕ no lo recibe | ○ | 〔12/10〕 |
| Pro Tools | ○ (desde 2020.9) | ✕ no lo recibe | ○ | 〔12/10〕 |
| Studio One / Studio Pro | — | ✕ no lo recibe | ○ | 〔12/10〕 |
| Cubase | — | ✕ no lo recibe | ○ | Aún sin confirmar |
| Bitwig Studio | ○ | ○ | — | Aún sin confirmar |

## Paso común — conectar el iPhone al Mac (reloj MIDI, MTC)
1. Conecta el iPhone al Mac por USB.
2. En el Mac, abre «Configuración de Audio MIDI» → Window → Show MIDI Studio → haz clic en el icono del iPhone y elige «Enable». 〔12/13 아이폰 실기에서 단계 확인〕
3. TempoScope para Mac no necesita este paso. «TempoScope Clock» aparece directamente en tu DAW.

## Ableton Live ✅
**Ableton Link (gratis)**
1. Live: Settings → Link, Tempo & MIDI → activa Link. Si aparece el botón «LINK» en la barra superior, púlsalo.
2. TempoScope: ajustes del metrónomo → activa «Ableton Link». Ambos deben estar en la misma red Wi-Fi (en un solo Mac también sirve).
3. Si cambias el tempo en uno de los dos, el otro lo sigue.

**Enviar reloj MIDI (Pro) — Live sigue a la app**
1. TempoScope: activa «Enviar reloj MIDI».
2. Live: Settings → Link, Tempo & MIDI → en la fila de la entrada de puerto MIDI «TempoScope Clock» (en iPhone, el nombre del iPhone), activa **Sync**.
3. Activa «EXT» en la barra superior de Live. Al reproducir en la app, Live arranca a la vez.
- Si reinicias, Live vuelve a la posición inicial.

**Seguir el reloj del DAW (Pro) — la app sigue a Live**
1. Live: en la fila de la salida de puerto MIDI «TempoScope Clock In», activa **Sync**.
2. TempoScope: activa «Seguir el reloj del DAW» → cuando aparezca «Esperando reloj», reproduce en Live.

## Logic Pro 〔12/10〕
- No recibe reloj MIDI. Usa **Ableton Link** o **MTC**.
- MTC: en los ajustes de sincronización de Logic, configúralo para recibir MTC y elige «TempoScope Clock» como entrada. 〔메뉴 이름 12/10 화면 확인〕
- Ajusta el tempo y la velocidad de fotogramas de Logic igual que en TempoScope (el MTC solo envía la posición).

## Pro Tools 〔12/10〕
- No recibe reloj MIDI. Usa **Ableton Link** o **MTC**.
- MTC: en los ajustes de Session/Synchronization, elige «TempoScope Clock» como entrada MTC y activa Online. 〔12/10 화면 확인〕

## Studio One / Studio Pro 〔12/10〕
- No recibe reloj MIDI. Usa **MTC**.
- MTC: en Settings, añade «TempoScope Clock» en External Devices y configúralo para recibir MTC; después activa la sincronización externa en los ajustes de sincronización del tema (Song). 〔12/10 화면 확인〕

## Conviene saber
- Cambiar el tempo durante la reproducción puede desplazar la posición del compás en el receptor. Para cambiarlo, detén y vuelve a reproducir.
- El compás no va en el reloj MIDI. Si tu mapa de tempo mezcla 3/4 y 6/8, pon los mismos compases en tu DAW.
- El reloj MIDI se desactiva mientras Ableton Link está activado.
- Si cambias los ajustes de MTC durante la reproducción, se reinicia desde el principio.
