# TempoScope — Connecter votre DAW

## À choisir d’abord — quoi utiliser avec votre DAW
| DAW | Ableton Link | Horloge MIDI (app → DAW) | MTC (app → DAW) | Statut |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | Confirmé |
| Logic Pro | ○ (à partir de 10.7.5) | ✕ non reçue | ○ | 〔12/10〕 |
| Pro Tools | ○ (à partir de 2020.9) | ✕ non reçue | ○ | 〔12/10〕 |
| Studio One / Studio Pro | — | ✕ non reçue | ○ | 〔12/10〕 |
| Cubase | — | ✕ non reçue | ○ | Pas encore confirmé |
| Bitwig Studio | ○ | ○ | — | Pas encore confirmé |

## Étape commune — relier l’iPhone au Mac (horloge MIDI, MTC)
1. Branchez l’iPhone au Mac en USB.
2. Sur le Mac, ouvrez « Configuration audio et MIDI » → Window → Show MIDI Studio → cliquez sur l’icône de l’iPhone et choisissez « Enable ». 〔12/13 아이폰 실기에서 단계 확인〕
3. TempoScope pour Mac n’a pas besoin de cette étape. « TempoScope Clock » apparaît directement dans votre DAW.

## Ableton Live ✅
**Ableton Link (gratuit)**
1. Live : Settings → Link, Tempo & MIDI → activez Link. Si le bouton « LINK » apparaît dans la barre du haut, cliquez dessus.
2. TempoScope : réglages du métronome → activez « Ableton Link ». Les deux doivent être sur le même Wi-Fi (sur un seul Mac, c’est possible aussi).
3. Si vous changez le tempo d’un côté, l’autre suit.

**Envoyer l’horloge MIDI (Pro) — Live suit l’app**
1. TempoScope : activez « Envoyer l’horloge MIDI ».
2. Live : Settings → Link, Tempo & MIDI → sur la ligne de l’entrée de port MIDI « TempoScope Clock » (sur iPhone, le nom de l’iPhone), activez **Sync**.
3. Activez « EXT » dans la barre du haut de Live. Quand vous lancez la lecture dans l’app, Live démarre avec elle.
- Si vous relancez, Live revient à la position de départ.

**Suivre l’horloge du DAW (Pro) — l’app suit Live**
1. Live : sur la ligne de la sortie de port MIDI « TempoScope Clock In », activez **Sync**.
2. TempoScope : activez « Suivre l’horloge du DAW » → quand « En attente de l’horloge » s’affiche, lancez la lecture dans Live.

## Logic Pro 〔12/10〕
- Il ne reçoit pas l’horloge MIDI. Utilisez **Ableton Link** ou **MTC**.
- MTC : dans les réglages de synchronisation de Logic, réglez-le pour recevoir le MTC et choisissez « TempoScope Clock » comme entrée. 〔메뉴 이름 12/10 화면 확인〕
- Réglez le tempo et la fréquence d’images de Logic comme dans TempoScope (le MTC n’envoie que la position).

## Pro Tools 〔12/10〕
- Il ne reçoit pas l’horloge MIDI. Utilisez **Ableton Link** ou **MTC**.
- MTC : dans les réglages Session/Synchronization, choisissez « TempoScope Clock » comme entrée MTC et activez Online. 〔12/10 화면 확인〕

## Studio One / Studio Pro 〔12/10〕
- Il ne reçoit pas l’horloge MIDI. Utilisez le **MTC**.
- MTC : dans Settings, ajoutez « TempoScope Clock » dans External Devices et réglez-le pour recevoir le MTC ; puis activez la synchronisation externe dans les réglages de synchronisation du morceau (Song). 〔12/10 화면 확인〕

## Bon à savoir
- Changer le tempo pendant la lecture peut décaler la position de mesure côté récepteur. Pour le changer, arrêtez puis relancez.
- La signature rythmique ne passe pas par l’horloge MIDI. Si votre carte de tempo mélange 3/4 et 6/8, saisissez les mêmes signatures dans votre DAW.
- L’horloge MIDI est désactivée tant qu’Ableton Link est activé.
- Modifier les réglages MTC pendant la lecture la relance depuis le début.
