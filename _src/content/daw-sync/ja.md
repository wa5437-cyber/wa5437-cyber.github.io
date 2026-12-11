# TempoScope — DAW との接続

## DAW 別の早見表
| DAW | Ableton Link | MIDI クロック(アプリ → DAW) | MTC(アプリ → DAW) | 確認 |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | 確認済み |
| Logic Pro | ○(10.7.5 以降) | ✕ 受信しません | ○ | 〔12/10〕 |
| Pro Tools | ○(2020.9 以降) | ✕ 受信しません | ○ | 〔12/10〕 |
| Studio One / Studio Pro | — | ✕ 受信しません | ○ | 〔12/10〕 |
| Cubase | — | ✕ 受信しません | ○ | 未確認 |
| Bitwig Studio | ○ | ○ | — | 未確認 |

## 共通 — iPhone を Mac につなぐ(MIDI クロック・MTC)
1. iPhone を USB で Mac につなぎます。
2. Mac で「Audio MIDI 設定」→ Window → Show MIDI Studio → iPhone のアイコンをクリックして「Enable」。〔12/13 아이폰 실기에서 단계 확인〕
3. Mac 版 TempoScope ではこの手順は不要です。DAW に「TempoScope Clock」がそのまま表示されます。

## Ableton Live ✅
**Ableton Link(無料)**
1. Live:Settings → Link, Tempo & MIDI → Link をオン。上部バーに「LINK」ボタンが表示されたらクリックします。
2. TempoScope:メトロノーム設定 → 「Ableton Link」をオン。同じ Wi-Fi に接続している必要があります(同じ Mac 上でも使えます)。
3. どちらでテンポを変えても、もう一方に反映されます。

**MIDI クロックを送信(Pro)— Live がアプリに追従**
1. TempoScope:「MIDI クロックを送信」をオン。
2. Live:Settings → Link, Tempo & MIDI → MIDI ポートの入力「TempoScope Clock」(iPhone の場合は iPhone の名前)の行で **Sync** をオン。
3. Live 上部バーの「EXT」をオン。アプリで再生すると Live も一緒に始まります。
- 再スタートすると、Live は先頭位置に戻ります。

**DAW のクロックに追従(Pro)— アプリが Live に追従**
1. Live:MIDI ポートの出力「TempoScope Clock In」の行で **Sync** をオン。
2. TempoScope:「DAW のクロックに追従」をオン →「クロック待機中」と表示されたら Live で再生。

## Logic Pro 〔12/10〕
- MIDI クロックは受信しません。**Ableton Link** か **MTC** を使ってください。
- MTC:Logic の同期設定で MTC を受信するように設定し、入力を「TempoScope Clock」にします。〔메뉴 이름 12/10 화면 확인〕
- Logic のテンポとフレームレートを TempoScope と同じにします(MTC が送るのは位置だけです)。

## Pro Tools 〔12/10〕
- MIDI クロックは受信しません。**Ableton Link** か **MTC** を使ってください。
- MTC:Session/Synchronization の設定で MTC の入力を「TempoScope Clock」にし、Online をオンにします。〔12/10 화면 확인〕

## Studio One / Studio Pro 〔12/10〕
- MIDI クロックは受信しません。**MTC** を使ってください。
- MTC:Settings の External Devices に「TempoScope Clock」を追加して MTC を受信するように設定し、ソング設定の同期で外部同期をオンにします。〔12/10 화면 확인〕

## 知っておきたいこと
- 再生中にテンポを変えると、受信側の小節位置がずれることがあります。テンポを変えるときは停止 → 再生をおすすめします。
- 拍子は MIDI クロックに含まれません。3/4 と 6/8 が混在するテンポマップの場合は、DAW にも同じ拍子を設定してください。
- Ableton Link がオンの間、MIDI クロックはオフになります。
- 再生中に MTC の設定を変えると最初からやり直します。
