# TempoScope — Conectando à sua DAW

## Escolha primeiro — o que usar com a sua DAW
| DAW | Ableton Link | MIDI Clock (app → DAW) | MTC (app → DAW) | Status |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | Confirmado |
| Logic Pro | ○ (a partir da 10.7.5) | ✕ não recebe | ○ | 〔12/10〕 |
| Pro Tools | ○ (a partir da 2020.9) | ✕ não recebe | ○ | 〔12/10〕 |
| Studio One / Studio Pro | — | ✕ não recebe | ○ | 〔12/10〕 |
| Cubase | — | ✕ não recebe | ○ | Ainda não confirmado |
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

## Logic Pro 〔12/10〕
- Não recebe MIDI Clock. Use o **Ableton Link** ou o **MTC**.
- MTC: nos ajustes de sincronização do Logic, configure para receber MTC e escolha «TempoScope Clock» como entrada. 〔메뉴 이름 12/10 화면 확인〕
- Deixe o andamento e a taxa de quadros do Logic iguais aos do TempoScope (o MTC envia apenas a posição).

## Pro Tools 〔12/10〕
- Não recebe MIDI Clock. Use o **Ableton Link** ou o **MTC**.
- MTC: nos ajustes de Session/Synchronization, escolha «TempoScope Clock» como entrada MTC e ative Online. 〔12/10 화면 확인〕

## Studio One / Studio Pro 〔12/10〕
- Não recebe MIDI Clock. Use o **MTC**.
- MTC: em Settings, adicione «TempoScope Clock» em External Devices e configure para receber MTC; depois ative a sincronização externa nos ajustes de sincronização da música (Song). 〔12/10 화면 확인〕

## Bom saber
- Mudar o andamento durante a reprodução pode deslocar a posição do compasso no receptor. Para mudar, pare e toque de novo.
- A fórmula de compasso não vai no MIDI Clock. Se o seu mapa de tempo mistura 3/4 e 6/8, coloque as mesmas fórmulas de compasso na sua DAW.
- O MIDI Clock fica desligado enquanto o Ableton Link está ativado.
- Alterar os ajustes de MTC durante a reprodução reinicia do começo.
