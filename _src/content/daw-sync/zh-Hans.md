# TempoScope — 连接你的 DAW

## 先选择 — 你的 DAW 该用哪种
| DAW | Ableton Link | MIDI 时钟（App → DAW） | MTC（App → DAW） | 状态 |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | 已确认 |
| Logic Pro | ○（10.7.5 起） | ✕ 不接收 | ○ | 〔12/10〕 |
| Pro Tools | ○（2020.9 起） | ✕ 不接收 | ○ | 〔12/10〕 |
| Studio One / Studio Pro | — | ✕ 不接收 | ○ | 〔12/10〕 |
| Cubase | — | ✕ 不接收 | ○ | 尚未确认 |
| Bitwig Studio | ○ | ○ | — | 尚未确认 |

## 通用步骤 — 将 iPhone 连接到 Mac（MIDI 时钟、MTC）
1. 用 USB 将 iPhone 连接到 Mac。
2. 在 Mac 上打开「音频 MIDI 设置」→ Window → Show MIDI Studio → 点按 iPhone 图标，选择「Enable」。〔12/13 아이폰 실기에서 단계 확인〕
3. Mac 版 TempoScope 不需要这一步。DAW 中会直接显示「TempoScope Clock」。

## Ableton Live ✅
**Ableton Link（免费）**
1. Live：Settings → Link, Tempo & MIDI → 打开 Link。若顶部栏出现「LINK」按钮，请点按它。
2. TempoScope：节拍器设置 → 打开「Ableton Link」。两者需处于同一 Wi-Fi（同一台 Mac 上也可以）。
3. 在任一方更改速度，另一方会同步跟随。

**发送 MIDI 时钟（Pro）— Live 跟随 App**
1. TempoScope：打开「发送 MIDI 时钟」。
2. Live：Settings → Link, Tempo & MIDI → 在 MIDI 端口的输入「TempoScope Clock」（iPhone 则为 iPhone 的名称）一行中打开 **Sync**。
3. 打开 Live 顶部栏的「EXT」。在 App 中播放时，Live 会一同开始。
- 重新开始后，Live 会回到起始位置。

**跟随 DAW 时钟（Pro）— App 跟随 Live**
1. Live：在 MIDI 端口的输出「TempoScope Clock In」一行中打开 **Sync**。
2. TempoScope：打开「跟随 DAW 时钟」→ 出现「等待时钟」后，在 Live 中播放。

## Logic Pro 〔12/10〕
- 不接收 MIDI 时钟。请使用 **Ableton Link** 或 **MTC**。
- MTC：在 Logic 的同步设置中设为接收 MTC，并将输入选为「TempoScope Clock」。〔메뉴 이름 12/10 화면 확인〕
- 将 Logic 的速度和帧率设为与 TempoScope 相同（MTC 只发送位置）。

## Pro Tools 〔12/10〕
- 不接收 MIDI 时钟。请使用 **Ableton Link** 或 **MTC**。
- MTC：在 Session/Synchronization 设置中，将 MTC 输入选为「TempoScope Clock」，并打开 Online。〔12/10 화면 확인〕

## Studio One / Studio Pro 〔12/10〕
- 不接收 MIDI 时钟。请使用 **MTC**。
- MTC：在 Settings 的 External Devices 中添加「TempoScope Clock」并设为接收 MTC，然后在歌曲（Song）的同步设置中打开外部同步。〔12/10 화면 확인〕

## 须知
- 播放中更改速度可能导致接收端的小节位置错开。更改速度时建议先停止再播放。
- 拍号不包含在 MIDI 时钟中。如果速度映射里混有 3/4 和 6/8，请在 DAW 中也设置相同的拍号。
- 开启 Ableton Link 时，MIDI 时钟会关闭。
- 播放中更改 MTC 设置会从头重新开始。
