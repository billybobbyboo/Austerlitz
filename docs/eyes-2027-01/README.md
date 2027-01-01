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
- **Two more acts that hold an order or a coming move** (found while checking this pull request, not among the three the owner agreed, so left as they were): each headquarters' words of 04:00 stand on its
  card until 08:45, and the other side knows it from 07:25. Napoleon's say that the dispositions call his marshals "for the morning's orders"; Kutuzov's that "the emperors join the 4th Column on the plateau
  about 08:30-09:00", which is his enemy's next move an hour early. Adding them is one line (`ORDER_ACTS` in `app.js`: `gqg@0`, `ahq@0`). The owner's to decide.
- No person has read the new wording in use.
