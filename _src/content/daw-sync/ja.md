# TempoScope — DAW との接続

## DAW 別の早見表
| DAW | Ableton Link | MIDI クロック(アプリ → DAW) | MTC(アプリ → DAW) | DAW のクロックに追従(DAW → アプリ) | 確認 |
|---|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | ○ | 確認済み |
| Logic Pro | ○(10.7.5 以降) · [公開資料による](https://support.apple.com/en-us/106014) | ✕ 受信しません | ○ | ○ | 確認済み (MTC · 追従) |
| Pro Tools | ○(2020.9 以降) · [公開資料による](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ 受信しません | ○ | ○ | 確認済み (追従) |
| Studio One / Studio Pro | — | ✕ 受信しません · [公開資料による](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | ○ | 確認済み (追従) |
| Cubase | ○(Cubase Pro 16) · [公開資料による](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/synchronization/synchronization_ableton_link_c.html) | ✕ 受信しません · [公開資料による](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/settings_dialog/settings_dialog_transport_external_sync_sources_tab_r.html) | ○ | 未確認 | 未確認 |
| Bitwig Studio | ○ | ○ | — | ○ | 確認済み (追従) |

## 共通 — iPhone を Mac につなぐ(MIDI クロック・MTC)
1. iPhone を USB で Mac につなぎます。
2. Mac で「Audio MIDI 設定」→ ウインドウ → iOS デバイスブラウザを表示 → iPhone の横の「有効にする」。(メニュー名は macOS のバージョンによって異なる場合があります)
3. Mac 版 TempoScope ではこの手順は不要です。DAW に「TempoScope Clock」がそのまま表示されます。

## Ableton Live ✅
**Ableton Link(無料)**
1. Live:Settings → Link, Tempo & MIDI → Link をオン。上部バーに「LINK」ボタンが表示されたらクリックします。
2. TempoScope:メトロノーム → 「Ableton Link」をオン。同じ Wi-Fi に接続している必要があります(同じ Mac 上でも使えます)。
3. どちらでテンポを変えても、もう一方に反映されます。

**MIDI クロックを送信(Pro)— Live がアプリに追従**
1. TempoScope:「MIDI クロックを送信」をオン。
2. Live:Settings → Link, Tempo & MIDI → MIDI ポートの入力「TempoScope Clock」(iPhone の場合は iPhone の名前)の行で **Sync** をオン。
3. Live 上部バーの「EXT」をオン。アプリで再生すると Live も一緒に始まります。
- 再スタートすると、Live は先頭位置に戻ります。

**DAW のクロックに追従(Pro)— アプリが Live に追従**
1. Live:MIDI ポートの出力「TempoScope Clock In」の行で **Sync** をオン。
2. TempoScope:「DAW のクロックに追従」をオン →「クロック待機中」と表示されたら Live で再生。

## Logic Pro
- MIDI クロックは受信しません。**Ableton Link** か **MTC** を使ってください。
- MTC:File > Project Settings > Synchronization > General で「Sync Mode」を MTC にし、「Auto enable external sync and Tap Tempo」をオンにします。入力ポートを選ぶ必要はありません。TempoScope では「MIDIクロックを送信」「MTC(タイムコード)も送信」「最初の拍を 01:00:00:00 に」をオンにします(Logic の 1 小節目 = 01:00:00:00)。(メニュー名は英語版 Logic のものです)
- Logic のテンポとフレームレートを TempoScope と同じにします(MTC が送るのは位置だけです)。
- DAW のクロックに追従(Pro、アプリが Logic に追従):File > Project Settings > Synchronization > MIDI, destination “TempoScope Clock In”, check “Clock” をオン。TempoScope で「DAW のクロックに追従」をオンにして Logic で再生します。(メニュー名は英語版 Logic のものです)

## Pro Tools
- MIDI クロックは受信しません。**Ableton Link** か **MTC** を使ってください。
- MTC:Session/Synchronization の設定で MTC の入力を「TempoScope Clock」にし、Online をオンにします。(メニュー名はバージョンによって異なる場合があります)
- DAW のクロックに追従(Pro、アプリが Pro Tools に追従):Setup > MIDI > MIDI Beat Clock…, check “TempoScope Clock In”。TempoScope で「DAW のクロックに追従」をオンにして再生します。テンポを変えるときは Conductor トラックをオフにして手動テンポにします。

## Studio One / Studio Pro
- MIDI クロックは受信しません。**MTC** を使ってください。
- MTC:Settings の External Devices に「TempoScope Clock」を追加して MTC を受信するように設定し、ソング設定の同期で外部同期をオンにします。(メニュー名はバージョンによって異なる場合があります)
- DAW のクロックに追従(Pro、アプリが Studio Pro に追従):Settings > External Devices > Add > New Instrument, Send To “TempoScope Clock In”, “Send MIDI Clock” and “Use MIDI Clock Start” をオン。TempoScope で「DAW のクロックに追従」をオンにして再生します。位置は送られないので 1 小節目から再生してください。(英語版 Studio Pro 8 のメニュー名。異なる場合があります)

## Bitwig Studio
- DAW のクロックに追従(Pro、アプリが Bitwig に追従):Settings > Synchronization > MIDI Sync (OUT), clock button of “TempoScope Clock In” をオン。TempoScope で「DAW のクロックに追従」をオンにして再生します。(メニュー名はバージョンによって異なる場合があります)

## 知っておきたいこと
- アプリが MIDI クロックを送信しながら再生しているときにテンポを変えると、次の小節の1拍目から変わります。停止は不要です(1.8.1 以降)。以前のバージョンでは停止 → 再生してください。アプリが DAW に追従しているとき(DAW のクロックに追従)は停止は不要です。受信テンポの表示はすぐ変わり、音はテンポが落ち着いてから次の小節で合います。
- 拍子は MIDI クロックに含まれません。3/4 と 6/8 が混在するテンポマップの場合は、DAW にも同じ拍子を設定してください。
- Ableton Link がオンの間、MIDI クロックはオフになります。
- 再生中に MTC の設定を変えると最初からやり直します。
