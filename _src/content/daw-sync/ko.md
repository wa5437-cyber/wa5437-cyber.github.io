# TempoScope — DAW 연결하기

## 먼저 고르기 — 내 DAW에 무엇을 쓰나
| DAW | Ableton Link | MIDI 클럭(앱 → DAW) | MTC(앱 → DAW) | DAW 클럭 따라가기(DAW → 앱) | 확인 |
|---|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | ○ | 확인됨 |
| Logic Pro | ○(10.7.5 부터) · [공개 자료 기준](https://support.apple.com/en-us/106014) | ✕ 받지 않음 | ○ | ○ | 확인됨 (MTC · 따라가기) |
| Pro Tools | ○(2020.9 부터) · [공개 자료 기준](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ 받지 않음 | ○ | ○ | 확인됨 (따라가기) |
| Studio One / Studio Pro | — | ✕ 받지 않음 · [공개 자료 기준](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | ○ | 확인됨 (따라가기) |
| Cubase | ○(Cubase Pro 16) · [공개 자료 기준](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/synchronization/synchronization_ableton_link_c.html) | ✕ 받지 않음 · [공개 자료 기준](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/settings_dialog/settings_dialog_transport_external_sync_sources_tab_r.html) | ○ | 확인 안 됨 | 확인 안 됨 |
| Bitwig Studio | ○ | ○ | — | ○ | 확인됨 (따라가기) |

## 공통 — 아이폰을 맥에 잇기 (MIDI 클럭·MTC)
1. 아이폰을 USB 로 맥에 잇습니다.
2. 맥에서 「오디오 MIDI 설정」 → 윈도우 → iOS 기기 브라우저 보기 → 아이폰 옆 「활성화」. (메뉴 이름은 macOS 버전에 따라 다를 수 있습니다)
3. 맥용 TempoScope 는 이 단계가 필요 없습니다. DAW 에서 「TempoScope Clock」이 바로 보입니다.

## Ableton Live ✅
**Ableton Link (무료)**
1. Live: 설정 → Link, Tempo & MIDI → Link 켜기. 위쪽 막대에 「LINK」 단추가 보이면 누릅니다.
2. TempoScope: 「메트로놈」 → 「Ableton Link」 켜기. 같은 와이파이(맥은 같은 맥도 됨)여야 합니다.
3. 둘 중 어디서 템포를 바꿔도 같이 바뀝니다.

**MIDI 클럭 보내기 (Pro) — Live 가 앱을 따라옴**
1. TempoScope: 「MIDI 클럭 보내기」 켜기.
2. Live: 설정 → Link, Tempo & MIDI → MIDI 포트의 입력 「TempoScope Clock」(아이폰이면 아이폰 이름) 줄에서 **Sync** 켜기.
3. Live 위쪽 막대 「EXT」 켜기. 앱에서 재생하면 Live 가 같이 시작합니다.
- 다시 시작하면 Live 는 처음 위치로 돌아갑니다.

**DAW 클럭 따라가기 (Pro) — 앱이 Live 를 따라옴**
1. Live: MIDI 포트의 출력 「TempoScope Clock In」 줄에서 **Sync** 켜기.
2. TempoScope: 「DAW 클럭 따라가기」 켜기 → 「클럭 기다리는 중」이 보이면 Live 에서 재생.

## Logic Pro
- MIDI 클럭은 받지 않습니다. **Ableton Link** 또는 **MTC** 를 쓰세요.
- MTC: 파일 > 프로젝트 설정 > 동기화 > 일반에서 「동기화 모드」를 MTC 로 바꾸고 「외부 동기화 및 탭 템포 자동 활성화」를 켭니다. 입력 포트는 따로 고르지 않아도 됩니다. TempoScope 에서는 「MIDI 클럭 보내기」·「MTC(타임코드)도 보내기」·「첫 박을 01:00:00:00 으로」를 켭니다(Logic 1마디 = 01:00:00:00).
- Logic 의 템포·프레임 속도를 TempoScope 와 같게 맞춥니다(MTC 는 위치만 알림).
- DAW 클럭 따라가기 (Pro, 앱이 Logic 을 따라옴): 파일 > 프로젝트 설정 > 동기화… > MIDI 에서 대상 「TempoScope Clock In」의 「클락」을 체크합니다. TempoScope 에서 「DAW 클럭 따라가기」를 켜고 Logic 에서 재생합니다.

## Pro Tools
- MIDI 클럭은 받지 않습니다. **Ableton Link** 또는 **MTC**.
- MTC: 동기화(Session/Synchronization) 설정에서 MTC 입력 「TempoScope Clock」, 온라인(Online) 켜기. (메뉴 이름은 버전에 따라 다를 수 있습니다)
- DAW 클럭 따라가기 (Pro, 앱이 Pro Tools 를 따라옴): Setup > MIDI > MIDI Beat Clock… 에서 「TempoScope Clock In」을 체크합니다. TempoScope 에서 「DAW 클럭 따라가기」를 켜고 재생합니다. 템포를 바꾸려면 지휘자(Conductor) 트랙을 끄고 수동 템포로 바꿉니다.

## Studio One / Studio Pro
- MIDI 클럭은 받지 않습니다. **MTC** 를 쓰세요.
- MTC: 설정 → 외장 장치에 「TempoScope Clock」을 넣고 「MTC 받기」, 송(곡) 설정의 동기화에서 외부 동기화 켜기. (메뉴 이름은 버전에 따라 다를 수 있습니다)
- DAW 클럭 따라가기 (Pro, 앱이 Studio Pro 를 따라옴): 환경설정 > 외장 장치 > 추가 > 새 악기에서 보내기를 「TempoScope Clock In」으로 하고 「MIDI 클락 보내기」·「MIDI 클락 스타트 사용」을 켭니다. TempoScope 에서 「DAW 클럭 따라가기」를 켜고 재생합니다. 위치는 보내지 않으니 1마디부터 재생하세요. (Studio Pro 8 화면 이름)

## Bitwig Studio
- DAW 클럭 따라가기 (Pro, 앱이 Bitwig 를 따라옴): Settings > Synchronization > MIDI Sync (OUT) 에서 「TempoScope Clock In」의 클럭 단추를 켭니다(영어 화면 이름). TempoScope 에서 「DAW 클럭 따라가기」를 켜고 재생합니다. (메뉴 이름은 버전에 따라 다를 수 있습니다)

## 알아 두기
- 앱이 MIDI 클럭을 보내며 재생하는 중에 템포를 바꾸면 다음 마디 첫 박부터 바뀝니다. 정지하지 않아도 됩니다(1.8.1부터). 이전 버전에서는 정지 → 재생을 권합니다. 앱이 DAW 를 따라갈 때(DAW 클럭 따라가기)는 정지하지 않아도 됩니다. 받는 템포 표시는 바로 바뀌고, 소리는 템포가 자리 잡은 뒤 다음 마디부터 맞춰집니다.
- 박자표는 MIDI 클럭에 없습니다. 3/4·6/8 이 섞인 마디 맵이면 DAW 에도 같은 박자표를 넣으세요.
- Ableton Link 를 켜 두는 동안 MIDI 클럭은 꺼집니다.
- 재생 중에 MTC 설정을 바꾸면 처음부터 다시 시작합니다.
