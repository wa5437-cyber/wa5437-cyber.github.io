# TempoScope — DAW 연결하기

## 먼저 고르기 — 내 DAW에 무엇을 쓰나
| DAW | Ableton Link | MIDI 클럭(앱 → DAW) | MTC(앱 → DAW) | 확인 |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | 확인됨 |
| Logic Pro | ○(10.7.5 부터) | ✕ 받지 않음 | ○ | 〔12/10〕 |
| Pro Tools | ○(2020.9 부터) | ✕ 받지 않음 | ○ | 〔12/10〕 |
| Studio One / Studio Pro | — | ✕ 받지 않음 | ○ | 〔12/10〕 |
| Cubase | — | ✕ 받지 않음 | ○ | 확인 안 됨 |
| Bitwig Studio | ○ | ○ | — | 확인 안 됨 |

## 공통 — 아이폰을 맥에 잇기 (MIDI 클럭·MTC)
1. 아이폰을 USB 로 맥에 잇습니다.
2. 맥에서 「오디오 MIDI 설정」 → 윈도우 → MIDI 스튜디오 보기 → 아이폰 아이콘을 눌러 「사용」. 〔12/13 아이폰 실기에서 단계 확인〕
3. 맥용 TempoScope 는 이 단계가 필요 없습니다. DAW 에서 「TempoScope Clock」이 바로 보입니다.

## Ableton Live ✅
**Ableton Link (무료)**
1. Live: 설정 → Link, Tempo & MIDI → Link 켜기. 위쪽 막대에 「LINK」 단추가 보이면 누릅니다.
2. TempoScope: 메트로놈 설정 → 「Ableton Link」 켜기. 같은 와이파이(맥은 같은 맥도 됨)여야 합니다.
3. 둘 중 어디서 템포를 바꿔도 같이 바뀝니다.

**MIDI 클럭 보내기 (Pro) — Live 가 앱을 따라옴**
1. TempoScope: 「MIDI 클럭 보내기」 켜기.
2. Live: 설정 → Link, Tempo & MIDI → MIDI 포트의 입력 「TempoScope Clock」(아이폰이면 아이폰 이름) 줄에서 **Sync** 켜기.
3. Live 위쪽 막대 「EXT」 켜기. 앱에서 재생하면 Live 가 같이 시작합니다.
- 다시 시작하면 Live 는 처음 위치로 돌아갑니다.

**DAW 클럭 따라가기 (Pro) — 앱이 Live 를 따라옴**
1. Live: MIDI 포트의 출력 「TempoScope Clock In」 줄에서 **Sync** 켜기.
2. TempoScope: 「DAW 클럭 따라가기」 켜기 → 「클럭 기다리는 중」이 보이면 Live 에서 재생.

## Logic Pro 〔12/10〕
- MIDI 클럭은 받지 않습니다. **Ableton Link** 또는 **MTC** 를 쓰세요.
- MTC: Logic 의 동기화 설정에서 MTC 를 받도록 하고 입력을 「TempoScope Clock」으로. 〔메뉴 이름 12/10 화면 확인〕
- Logic 의 템포·프레임 속도를 TempoScope 와 같게 맞춥니다(MTC 는 위치만 알림).

## Pro Tools 〔12/10〕
- MIDI 클럭은 받지 않습니다. **Ableton Link** 또는 **MTC**.
- MTC: 동기화(Session/Synchronization) 설정에서 MTC 입력 「TempoScope Clock」, 온라인(Online) 켜기. 〔12/10 화면 확인〕

## Studio One / Studio Pro 〔12/10〕
- MIDI 클럭은 받지 않습니다. **MTC** 를 쓰세요.
- MTC: 설정 → 외부 장치에 「TempoScope Clock」을 넣고 「MTC 받기」, 송(곡) 설정의 동기화에서 외부 동기화 켜기. 〔12/10 화면 확인〕

## 알아 두기
- 재생 중 템포를 바꾸면 받는 쪽 마디 위치가 어긋날 수 있습니다 → 정지 → 재생.
- 박자표는 MIDI 클럭에 없습니다. 3/4·6/8 이 섞인 마디 맵이면 DAW 에도 같은 박자표를 넣으세요.
- Ableton Link 를 켜 두는 동안 MIDI 클럭은 꺼집니다.
- 재생 중에 MTC 설정을 바꾸면 처음부터 다시 시작합니다.
