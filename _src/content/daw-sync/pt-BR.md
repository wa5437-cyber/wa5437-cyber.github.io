# TempoScope — Conectando à sua DAW

## Escolha primeiro — o que usar com a sua DAW
| DAW | Ableton Link | MIDI Clock (app → DAW) | MTC (app → DAW) | Status |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | Confirmado |
| Logic Pro | ○ (a partir da 10.7.5) · [segundo fontes públicas](https://support.apple.com/en-us/106014) | ✕ não recebe | ○ | Confirmado (MTC) |
| Pro Tools | ○ (a partir da 2020.9) · [segundo fontes públicas](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ não recebe | ○ | Ainda não confirmado |
| Studio One / Studio Pro | — | ✕ não recebe · [segundo fontes públicas](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | Ainda não confirmado |
| Cubase | — | ✕ não recebe · [segundo fontes públicas](https://www.soundonsound.com/techniques/cubase-synchronisation-options) | ○ | Ainda não confirmado |
| Bitwig Studio | ○ | ○ | — | Ainda não confirmado |

## Passo comum — conectar o iPhone ao Mac (MIDI Clock, MTC)
1. Conecte o iPhone ao Mac por USB.
2. No Mac, abra a «Configuração de Áudio e MIDI» → Window → Show MIDI Studio → clique no ícone do iPhone e escolha «Enable». 〔12/13 아이폰 실기에서 단계 확인〕
3. O TempoScope para Mac não precisa deste passo. «TempoScope Clock» aparece direto na sua DAW.

## Ableton Live ✅
**Ableton Link (grátis)**
1. Live: Settings → Link, Tempo & MIDI → ative o Link. Se o botão «LINK» aparecer na barra superior, clique nele.
2. TempoScope: ajustes do metrônomo → ative «Ableton Link». Os dois precisam estar no mesmo Wi-Fi (no mesmo Mac também funciona).
3. Mudando o andamento em um, o outro acompanha.

**Enviar MIDI Clock (Pro) — o Live acompanha o app**
1. TempoScope: ative «Enviar MIDI Clock».
2. Live: Settings → Link, Tempo & MIDI → na linha da entrada de porta MIDI «TempoScope Clock» (no iPhone, o nome do iPhone), ative **Sync**.
3. Ative «EXT» na barra superior do Live. Ao tocar no app, o Live começa junto.
- Se você reiniciar, o Live volta à posição inicial.

**Seguir o clock da DAW (Pro) — o app acompanha o Live**
1. Live: na linha da saída de porta MIDI «TempoScope Clock In», ative **Sync**.
2. TempoScope: ative «Seguir o clock da DAW» → quando aparecer «Aguardando clock», toque no Live.

## Logic Pro
- Não recebe MIDI Clock. Use o **Ableton Link** ou o **MTC**.
- MTC: em File > Project Settings > Synchronization > General, defina «Sync Mode» como MTC e ative «Auto enable external sync and Tap Tempo». Não é preciso escolher uma porta de entrada. No TempoScope, ative «Enviar MIDI Clock», «Enviar também MTC (timecode)» e «Primeiro tempo em 01:00:00:00» (o compasso 1 do Logic é 01:00:00:00). (Os nomes dos menus são os do Logic em inglês.)
- Deixe o andamento e a taxa de quadros do Logic iguais aos do TempoScope (o MTC envia apenas a posição).

## Pro Tools
- Não recebe MIDI Clock. Use o **Ableton Link** ou o **MTC**.
- MTC: nos ajustes de Session/Synchronization, escolha «TempoScope Clock» como entrada MTC e ative Online. (Os nomes dos menus podem variar conforme a versão.)

## Studio One / Studio Pro
- Não recebe MIDI Clock. Use o **MTC**.
- MTC: em Settings, adicione «TempoScope Clock» em External Devices e configure para receber MTC; depois ative a sincronização externa nos ajustes de sincronização da música (Song). (Os nomes dos menus podem variar conforme a versão.)

## Bom saber
- Mudar o andamento durante a reprodução pode deslocar a posição do compasso no receptor. Se isso acontecer, pare e toque de novo.
- A fórmula de compasso não vai no MIDI Clock. Se o seu mapa de tempo mistura 3/4 e 6/8, coloque as mesmas fórmulas de compasso na sua DAW.
- O MIDI Clock fica desligado enquanto o Ableton Link está ativado.
- Alterar os ajustes de MTC durante a reprodução reinicia do começo.
