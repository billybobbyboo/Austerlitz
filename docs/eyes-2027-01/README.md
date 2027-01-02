# What a headquarters can know: PR 6 of the roadmap of 1 January 2027 (#147)

What changed and why: `CHANGELOG.md`, the entry of #147. The findings: F-18, F-20, F-21, F-27 and F-32 in `docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md`; the plan: `ROADMAP.md` beside it, PR 6.

Who knows whom is a model reading: line of sight over this map's ground, the valley fog's rule, and authored limits. That no headquarters knew the other's orders is a design choice; no source read says what either knew.

## Before and after

Left `main` at `58629ce` (md5 `66f19b10b55d4a6a2384e18be401f161`), right this build (md5 `86b51ecc6d4523f1685ca7b335852f45`), in a window of 1366 x 900. Chromium 159 with software drawing.

| what | picture |
|---|---|
| 04:00, Allied eyes: Saint-Hilaire's card, then his full dossier from "Now" | ![](saint-hilaire-0400.jpg) |
| 08:45, "What changed": Allied eyes, then Napoleon's | ![](what-changed-0845.jpg) |
| 12:53, "What changed": Allied eyes, then Napoleon's | ![](what-changed-1253.jpg) |
| 11:15, "What changed" with everyone's eyes: the Guard's attack is in its own phase | ![](what-changed-1115-everyone.jpg) |
| 12:53, Allied eyes: the turn south is not on the map before it begins at 13:00 | ![](map-1253.jpg) |
| Napoleon's decision, opened from the timeline under Allied eyes | ![](event-opened.jpg) |

## Run it again

```
node tools/post-audit/eyes-rt.js                                the table of the changelog, headless, every five minutes (after npm run build)
node tools/post-audit/blocks.js --only eyes                     the page itself, a desktop's and a phone's
node tools/post-audit/blocks.js --only eyes --part desktop:cards
node tools/post-audit/eyes-mutate.js --set live|css|runtime     the negative controls: one rule put back at a time, each must fail
```

## Left open

- **The names on lines and group arrows** (F-19; decision 312 (a)): at 04:00 the Allied map still writes "Soult's assault · Legrand", and Napoleon's map draws the four ordered Allied routes by name. The owner's to look at again.
- **Four more acts that held an order or a coming move** are withheld since #148, on the owner's word of 2 January 2027: the words of 04:00 of both headquarters, of Liechtenstein's cavalry and of the
  Russian Guard infantry. This page named only the first two; the other two were found by listing every act a headquarters can read, over the whole day.
- **Acts that tell how long something lasts, or what a source has follow**, are left: they say what the troop is doing, in the account's words. Kutuzov's from 12:45 on ("until half past three in his report"),
  Kamensky's then, the Russian Guard's at dusk ("almost until midnight"), Dokhturov's at dusk ("march on through the night"), and Bagration's at dawn, by the post house "from which Stutterheim has him advance".
- No person has read the new wording in use.
