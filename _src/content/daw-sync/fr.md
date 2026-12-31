# TempoScope — Connecter votre DAW

## À choisir d’abord — quoi utiliser avec votre DAW
| DAW | Ableton Link | Horloge MIDI (app → DAW) | MTC (app → DAW) | Suivre l’horloge du DAW (DAW → app) | Statut |
|---|---|---|---|---|---|
| Ableton Live | ○ | ○ | — | ○ | Confirmé |
| Logic Pro | ○ (à partir de 10.7.5) · [selon des sources publiques](https://support.apple.com/en-us/106014) | ✕ non reçue | ○ | ○ | Confirmé (MTC · suivi) |
| Pro Tools | ○ (à partir de 2020.9) · [selon des sources publiques](https://www.production-expert.com/home-page/2020/9/14/avid-pro-tools-first-20209-released-with-macos-catalina-and-ableton-link-support) | ✕ non reçue | ○ | ○ | Confirmé (suivi) |
| Studio One / Studio Pro | — | ✕ non reçue · [selon des sources publiques](https://support.presonus.com/hc/en-us/articles/360045188372-Studio-One-6-MIDI-FAQ) | ○ | ○ | Confirmé (suivi) |
| Cubase | ○(Cubase Pro 16) · [selon des sources publiques](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/synchronization/synchronization_ableton_link_c.html) | ✕ non reçue · [selon des sources publiques](https://www.steinberg.help/r/cubase-pro/16.0/en/cubase_nuendo/topics/settings_dialog/settings_dialog_transport_external_sync_sources_tab_r.html) | ○ | Pas encore confirmé | Pas encore confirmé |
| Bitwig Studio | ○ | ○ | — | ○ | Confirmé (suivi) |

## Étape commune — relier l’iPhone au Mac (horloge MIDI, MTC)
1. Branchez l’iPhone au Mac en USB.
2. Sur le Mac, ouvrez « Configuration audio et MIDI » → Fenêtre → Afficher le navigateur d’appareils iOS → cliquez sur « Activer » à côté de votre iPhone. (Les noms de menu peuvent varier selon la version de macOS.)
3. TempoScope pour Mac n’a pas besoin de cette étape. « TempoScope Clock » apparaît directement dans votre DAW.

## Ableton Live ✅
**Ableton Link (gratuit)**
1. Live : Settings → Link, Tempo & MIDI → activez Link. Si le bouton « LINK » apparaît dans la barre du haut, cliquez dessus.
2. TempoScope : Métronome → activez « Ableton Link ». Les deux doivent être sur le même Wi-Fi (sur un seul Mac, c’est possible aussi).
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
- Suivre l’horloge du DAW (Pro, l’app suit Logic) : dans File > Project Settings > Synchronization > MIDI, destination “TempoScope Clock In”, check “Clock”. Dans TempoScope, activez « Suivre l’horloge du DAW » et lancez la lecture dans Logic. (Noms de menu de la version anglaise de Logic.)

## Pro Tools
- Il ne reçoit pas l’horloge MIDI. Utilisez **Ableton Link** ou **MTC**.
- MTC : dans les réglages Session/Synchronization, choisissez « TempoScope Clock » comme entrée MTC et activez Online. (Les noms de menu peuvent varier selon la version.)
- Suivre l’horloge du DAW (Pro, l’app suit Pro Tools) : dans Setup > MIDI > MIDI Beat Clock…, check “TempoScope Clock In”. Dans TempoScope, activez « Suivre l’horloge du DAW » et lancez la lecture. Pour changer de tempo, désactivez la piste Conductor et passez en tempo manuel.

## Studio One / Studio Pro
- Il ne reçoit pas l’horloge MIDI. Utilisez le **MTC**.
- MTC : dans Settings, ajoutez « TempoScope Clock » dans External Devices et réglez-le pour recevoir le MTC ; puis activez la synchronisation externe dans les réglages de synchronisation du morceau (Song). (Les noms de menu peuvent varier selon la version.)
- Suivre l’horloge du DAW (Pro, l’app suit Studio Pro) : dans Settings > External Devices > Add > New Instrument, Send To “TempoScope Clock In”, “Send MIDI Clock” and “Use MIDI Clock Start” activés. Dans TempoScope, activez « Suivre l’horloge du DAW » et lancez la lecture. Studio Pro n’envoie pas la position : lancez depuis la mesure 1. (Noms de menu anglais de Studio Pro 8 ; peuvent varier.)

## Bitwig Studio
- Suivre l’horloge du DAW (Pro, l’app suit Bitwig) : dans Settings > Synchronization > MIDI Sync (OUT), clock button of “TempoScope Clock In”, activez-le. Dans TempoScope, activez « Suivre l’horloge du DAW » et lancez la lecture. (Les noms de menu peuvent varier selon la version.)

## Bon à savoir
- Si vous changez le tempo pendant que l’app joue et envoie l’horloge MIDI, il s’applique dès le premier temps de la mesure suivante. Inutile d’arrêter la lecture (à partir de la version 1.8.1). Dans les versions précédentes, arrêtez puis relancez. Quand l’app suit votre DAW (« Suivre l’horloge du DAW »), inutile d’arrêter : le tempo reçu s’affiche aussitôt et le clic se recale à la mesure suivante une fois le tempo stabilisé.
- La signature rythmique ne passe pas par l’horloge MIDI. Si votre carte de tempo mélange 3/4 et 6/8, saisissez les mêmes signatures dans votre DAW.
- L’horloge MIDI est désactivée tant qu’Ableton Link est activé.
- Modifier les réglages MTC pendant la lecture la relance depuis le début.
