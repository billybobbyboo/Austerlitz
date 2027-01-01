# The way in: PR 0 of the roadmap of 1 January 2027 (#144)

The first card keeps its title and its three buttons in sight at every size, and the keys that scroll text scroll its text. What and why: `CHANGELOG.md`, the entry of #144. The findings: F-29 and F-30 in
`docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md`; the plan: `ROADMAP.md` beside it, PR 0.

## Before and after

Fresh pages, left `main` at `7f8e754` (md5 `e96731460cf39c6bdc05638c88185f37`), right this build (md5 `66f19b10b55d4a6a2384e18be401f161`). Chromium 159 with software drawing; the phones are emulated.

| window | picture |
|---|---|
| 844 x 390, a phone held sideways | ![](844x390.jpg) |
| 1366 x 640, a laptop's short window | ![](1366x640.jpg) |
| 1280 x 600 | ![](1280x600.jpg) |
| 390 x 844, a phone upright: unchanged | ![](390x844.jpg) |

## Run it again

```
node tools/ux-step4/block.js --card                      the card alone: thirteen sizes, the keys, a turn, the opening (about two minutes)
node tools/ux-step4/block.js <an older build> --card     any build: the one before this fails every part
node tools/ux-step4/block.js --card --only 844x390,opening
node tools/post-audit/card-mutate.js                     the negative controls: one rule broken at a time, each must fail
```

The whole block `ux4` runs inside `check:visual` at every size and inside `check:selftest` at four of them.

## Left open

- Where the system hides scroll bars (a phone, a Mac) only a line seen cut says that the card's text goes on: since UI/UX step 4 on an upright phone, now on one held sideways and in a short window too. PR 7 of the roadmap rewrites the card's words and order, and is the place to settle it.
- A real phone, Safari and a screen reader were not used.
