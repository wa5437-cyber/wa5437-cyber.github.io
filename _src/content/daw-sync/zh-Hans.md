# TempoScope — 连接你的 DAW

## 先选择 — 你的 DAW 该用哪种
| DAW | Ableton Link | MIDI 时钟（App → DAW） | MTC（App → DAW） | 跟随 DAW 时钟（DAW → App） | 状态 |
|---|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | ○ | 已确认 |
| Logic Pro | ○（10.7.5 起） · [依据公开资料](https://support.apple.com/en-us/106014) | ✕ 不接收 | ○ | ○ | 已确认 (MTC · 跟随) |
| Pro Tools | ○（2020.9 起） · [依据公开资料](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ 不接收 | ○ | ○ | 已确认 (跟随) |
| Studio One / Studio Pro | — | ✕ 不接收 · [依据公开资料](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | ○ | 已确认 (跟随) |
| Cubase | ○(Cubase Pro 16) · [依据公开资料](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/synchronization/synchronization_ableton_link_c.html) | ✕ 不接收 · [依据公开资料](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/settings_dialog/settings_dialog_transport_external_sync_sources_tab_r.html) | ○ | 尚未确认 | 尚未确认 |
| Bitwig Studio | ○ | ○ | — | ○ | 已确认 (跟随) |

## 通用步骤 — 将 iPhone 连接到 Mac（MIDI 时钟、MTC）
1. 用 USB 将 iPhone 连接到 Mac。
2. 在 Mac 上打开「音频 MIDI 设置」→ 窗口 → 显示 iOS 设备浏览器 → 点按 iPhone 旁边的「启用」。（菜单名称可能因 macOS 版本而异）
3. Mac 版 TempoScope 不需要这一步。DAW 中会直接显示「TempoScope Clock」。

## Ableton Live ✅
**Ableton Link（免费）**
1. Live：Settings → Link, Tempo & MIDI → 打开 Link。若顶部栏出现「LINK」按钮，请点按它。
2. TempoScope：节拍器 → 打开「Ableton Link」。两者需处于同一 Wi-Fi（同一台 Mac 上也可以）。
3. 在任一方更改速度，另一方会同步跟随。

**发送 MIDI 时钟（Pro）— Live 跟随 App**
1. TempoScope：打开「发送 MIDI 时钟」。
2. Live：Settings → Link, Tempo & MIDI → 在 MIDI 端口的输入「TempoScope Clock」（iPhone 则为 iPhone 的名称）一行中打开 **Sync**。
3. 打开 Live 顶部栏的「EXT」。在 App 中播放时，Live 会一同开始。
- 重新开始后，Live 会回到起始位置。

**跟随 DAW 时钟（Pro）— App 跟随 Live**
1. Live：在 MIDI 端口的输出「TempoScope Clock In」一行中打开 **Sync**。
2. TempoScope：打开「跟随 DAW 时钟」→ 出现「等待时钟」后，在 Live 中播放。

## Logic Pro
- 不接收 MIDI 时钟。请使用 **Ableton Link** 或 **MTC**。
- MTC：在 File > Project Settings > Synchronization > General 中，将「Sync Mode」设为 MTC，并打开「Auto enable external sync and Tap Tempo」。无需选择输入端口。在 TempoScope 中打开「发送 MIDI 时钟」「同时发送 MTC(时间码)」和「第一拍设为 01:00:00:00」（Logic 的第 1 小节 = 01:00:00:00）。（菜单名称为英文版 Logic 的名称）
- 将 Logic 的速度和帧率设为与 TempoScope 相同（MTC 只发送位置）。
- 跟随 DAW 时钟（Pro，App 跟随 Logic）：File > Project Settings > Synchronization > MIDI, destination “TempoScope Clock In”, check “Clock” 打开。在 TempoScope 中打开「跟随 DAW 时钟」，然后在 Logic 中播放。（菜单名称为英文版 Logic 的名称）

## Pro Tools
- 不接收 MIDI 时钟。请使用 **Ableton Link** 或 **MTC**。
- MTC：在 Session/Synchronization 设置中，将 MTC 输入选为「TempoScope Clock」，并打开 Online。（菜单名称可能因版本而异）
- 跟随 DAW 时钟（Pro，App 跟随 Pro Tools）：Setup > MIDI > MIDI Beat Clock…, check “TempoScope Clock In”。在 TempoScope 中打开「跟随 DAW 时钟」后播放。要更改速度，请关闭 Conductor 轨道并改用手动速度。

## Studio One / Studio Pro
- 不接收 MIDI 时钟。请使用 **MTC**。
- MTC：在 Settings 的 External Devices 中添加「TempoScope Clock」并设为接收 MTC，然后在歌曲（Song）的同步设置中打开外部同步。（菜单名称可能因版本而异）
- 跟随 DAW 时钟（Pro，App 跟随 Studio Pro）：Settings > External Devices > Add > New Instrument, Send To “TempoScope Clock In”, “Send MIDI Clock” and “Use MIDI Clock Start” 打开。在 TempoScope 中打开「跟随 DAW 时钟」后播放。Studio Pro 不发送位置，请从第 1 小节播放。（英文版 Studio Pro 8 的菜单名称，可能有所不同）

## Bitwig Studio
- 跟随 DAW 时钟（Pro，App 跟随 Bitwig）：Settings > Synchronization > MIDI Sync (OUT), clock button of “TempoScope Clock In” 打开。在 TempoScope 中打开「跟随 DAW 时钟」后播放。（菜单名称可能因版本而异）

## 须知
- App 在发送 MIDI 时钟并播放时更改速度，会从下一小节的第一拍开始生效，无需停止（1.8.1 起）。较早版本请停止后再播放。App 跟随 DAW（跟随 DAW 时钟）时无需停止：接收速度的显示会立即更新，声音会在速度稳定后从下一小节对齐。
- 拍号不包含在 MIDI 时钟中。如果速度映射里混有 3/4 和 6/8，请在 DAW 中也设置相同的拍号。
- 开启 Ableton Link 时，MIDI 时钟会关闭。
- 播放中更改 MTC 设置会从头重新开始。
