# TempoScope — Conectando à sua DAW

## Escolha primeiro — o que usar com a sua DAW
| DAW | Ableton Link | MIDI Clock (app → DAW) | MTC (app → DAW) | Seguir o clock da DAW (DAW → app) | Status |
|---|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | ○ | Confirmado |
| Logic Pro | ○ (a partir da 10.7.5) · [segundo fontes públicas](https://support.apple.com/en-us/106014) | ✕ não recebe | ○ | ○ | Confirmado (MTC · seguir) |
| Pro Tools | ○ (a partir da 2020.9) · [segundo fontes públicas](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ não recebe | ○ | ○ | Confirmado (seguir) |
| Studio One / Studio Pro | — | ✕ não recebe · [segundo fontes públicas](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | ○ | Confirmado (seguir) |
| Cubase | ○(Cubase Pro 16) · [segundo fontes públicas](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/synchronization/synchronization_ableton_link_c.html) | ✕ não recebe · [segundo fontes públicas](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/settings_dialog/settings_dialog_transport_external_sync_sources_tab_r.html) | ○ | Ainda não confirmado | Ainda não confirmado |
| Bitwig Studio | ○ | ○ | — | ○ | Confirmado (seguir) |

## Passo comum — conectar o iPhone ao Mac (MIDI Clock, MTC)
1. Conecte o iPhone ao Mac por USB.
2. No Mac, abra a «Configuração de Áudio e MIDI» → Janela → Mostrar Navegador de Dispositivos iOS → clique em «Ativar» ao lado do seu iPhone. (Os nomes de menu podem variar conforme a versão do macOS.)
3. O TempoScope para Mac não precisa deste passo. «TempoScope Clock» aparece direto na sua DAW.

## Ableton Live ✅
**Ableton Link (grátis)**
1. Live: Settings → Link, Tempo & MIDI → ative o Link. Se o botão «LINK» aparecer na barra superior, clique nele.
2. TempoScope: Metrônomo → ative «Ableton Link». Os dois precisam estar no mesmo Wi-Fi (no mesmo Mac também funciona).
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
- Seguir o clock da DAW (Pro, o app acompanha o Logic): em File > Project Settings > Synchronization > MIDI, destination “TempoScope Clock In”, check “Clock”. No TempoScope, ative «Seguir o clock da DAW» e toque no Logic. (Os nomes dos menus são os do Logic em inglês.)

## Pro Tools
- Não recebe MIDI Clock. Use o **Ableton Link** ou o **MTC**.
- MTC: nos ajustes de Session/Synchronization, escolha «TempoScope Clock» como entrada MTC e ative Online. (Os nomes dos menus podem variar conforme a versão.)
- Seguir o clock da DAW (Pro, o app acompanha o Pro Tools): em Setup > MIDI > MIDI Beat Clock…, check “TempoScope Clock In”. No TempoScope, ative «Seguir o clock da DAW» e toque. Para mudar o andamento, desligue a faixa Conductor e use andamento manual.

## Studio One / Studio Pro
- Não recebe MIDI Clock. Use o **MTC**.
- MTC: em Settings, adicione «TempoScope Clock» em External Devices e configure para receber MTC; depois ative a sincronização externa nos ajustes de sincronização da música (Song). (Os nomes dos menus podem variar conforme a versão.)
- Seguir o clock da DAW (Pro, o app acompanha o Studio Pro): em Settings > External Devices > Add > New Instrument, Send To “TempoScope Clock In”, “Send MIDI Clock” and “Use MIDI Clock Start” ativados. No TempoScope, ative «Seguir o clock da DAW» e toque. O Studio Pro não envia a posição: toque a partir do compasso 1. (Nomes de menu do Studio Pro 8 em inglês; podem variar.)

## Bitwig Studio
- Seguir o clock da DAW (Pro, o app acompanha o Bitwig): em Settings > Synchronization > MIDI Sync (OUT), clock button of “TempoScope Clock In”, ative. No TempoScope, ative «Seguir o clock da DAW» e toque. (Os nomes de menu podem variar conforme a versão.)

## Bom saber
- Se você mudar o andamento enquanto o app toca e envia MIDI Clock, ele vale a partir do primeiro tempo do compasso seguinte. Não é preciso parar a reprodução (a partir da versão 1.8.1). Em versões anteriores, pare e toque de novo. Quando o app acompanha a sua DAW («Seguir o clock da DAW»), não é preciso parar: o andamento recebido atualiza na hora e o clique se alinha a partir do compasso seguinte quando o andamento se estabiliza.
- A fórmula de compasso não vai no MIDI Clock. Se o seu mapa de tempo mistura 3/4 e 6/8, coloque as mesmas fórmulas de compasso na sua DAW.
- O MIDI Clock fica desligado enquanto o Ableton Link está ativado.
- Alterar os ajustes de MTC durante a reprodução reinicia do começo.
