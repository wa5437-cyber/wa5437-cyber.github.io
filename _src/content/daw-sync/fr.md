# TempoScope — Connecter votre DAW

## À choisir d’abord — quoi utiliser avec votre DAW
| DAW | Ableton Link | Horloge MIDI (app → DAW) | MTC (app → DAW) | Statut |
|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | Confirmé |
| Logic Pro | ○ (à partir de 10.7.5) · [selon des sources publiques](https://support.apple.com/en-us/106014) | ✕ non reçue | ○ | Confirmé (MTC) |
| Pro Tools | ○ (à partir de 2020.9) · [selon des sources publiques](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ non reçue | ○ | Pas encore confirmé |
| Studio One / Studio Pro | — | ✕ non reçue · [selon des sources publiques](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | Pas encore confirmé |
| Cubase | — | ✕ non reçue · [selon des sources publiques](https://www.soundonsound.com/techniques/cubase-synchronisation-options) | ○ | Pas encore confirmé |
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

## Logic Pro
- Il ne reçoit pas l’horloge MIDI. Utilisez **Ableton Link** ou **MTC**.
- MTC : dans File > Project Settings > Synchronization > General, réglez « Sync Mode » sur MTC et activez « Auto enable external sync and Tap Tempo ». Inutile de choisir un port d’entrée. Dans TempoScope, activez « Envoyer l’horloge MIDI », « Envoyer aussi le MTC (timecode) » et « Premier temps à 01:00:00:00 » (la mesure 1 de Logic correspond à 01:00:00:00). (Noms de menu de la version anglaise de Logic.)
- Réglez le tempo et la fréquence d’images de Logic comme dans TempoScope (le MTC n’envoie que la position).

## Pro Tools
- Il ne reçoit pas l’horloge MIDI. Utilisez **Ableton Link** ou **MTC**.
- MTC : dans les réglages Session/Synchronization, choisissez « TempoScope Clock » comme entrée MTC et activez Online. (Les noms de menu peuvent varier selon la version.)

## Studio One / Studio Pro
- Il ne reçoit pas l’horloge MIDI. Utilisez le **MTC**.
- MTC : dans Settings, ajoutez « TempoScope Clock » dans External Devices et réglez-le pour recevoir le MTC ; puis activez la synchronisation externe dans les réglages de synchronisation du morceau (Song). (Les noms de menu peuvent varier selon la version.)

## Bon à savoir
- Changer le tempo pendant la lecture peut décaler la position de mesure côté récepteur. Si c’est le cas, arrêtez puis relancez.
- La signature rythmique ne passe pas par l’horloge MIDI. Si votre carte de tempo mélange 3/4 et 6/8, saisissez les mêmes signatures dans votre DAW.
- L’horloge MIDI est désactivée tant qu’Ableton Link est activé.
- Modifier les réglages MTC pendant la lecture la relance depuis le début.
