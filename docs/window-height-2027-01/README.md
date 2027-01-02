# The phone's tall picture: the map keeps to the window's size without waiting to be told

What and why: `CHANGELOG.md`, the entry of #PRNUM. Found in the owner's second iPhone run of 2 January 2027 (`docs/pr17-measure/README.md`, 4).

| a phone's window of 402 x 714, the page having missed that it is no longer 874 tall | |
|---|---|
| ![](before.jpg) | ![](after.jpg) |
| before: `main`'s page, md5 `89d62a161688f5b85f58a73b5022655f` | after: md5 `b9e9e5bcf8b06b04803292b849748834` |

Chromium 159 with an emulated phone; the browser's message is kept from the page by the test.

## The fault

- **Seen once.** Of 25 iPhone reports in the repository 24 drew a picture of the window's size. The one of 2 January, 06:39 UTC, drew 402 x 874 in a window of 402 x 714: 874 is the height of the whole screen. All 25 ran inside the measuring page's frame, so how often it happens to a visitor is not known.
- **The weak spot is the map's own.** It took its size at the start and after that only on the browser's "resize". A message that does not come, or comes while the old height is still read, left it wrong for good.
- **What a visitor had.** The map too large and cut at the edge, its foot behind the panel. Names and figures answered a tap; an event's mark did not: it was looked for higher up than it was drawn, and a finger on Augezd's mark opened Buxhowden's card.
- **Why Safari did it is not known.** No Safari was run. Chromium brought the message ten times out of ten, at every moment of the load, in a frame and without. WebKit has open reports of the same kind: [281063](https://bugs.webkit.org/show_bug.cgi?id=281063), an old height after a change of page that scrolling mends (this map never scrolls), and [170595](https://bugs.webkit.org/show_bug.cgi?id=170595), wrong heights while a resize is handled.

## The mend

`windowWatch` in `app.js`: every animation frame, also when nothing is drawn, the window's size is compared with the picture's. Once they have differed for a quarter of a second, and the window has stood still meanwhile, the page raises the same "resize" itself, so that everything that listens hears it.

- **A quarter of a second**, so that bars that slide or a phone that turns are followed once and not at every step. A design value.
- **Not while the page is pinched larger.** A phone's browser may then give the part in sight as the window's size, and the map must not shrink to it. A precaution: whether today's Safari does so was not tried.
- **It costs less than a microsecond a frame** (0.75 here), when there is nothing to do.
- Where the browser does its part, nothing changes: its message is handled before the next frame, and the page says nothing itself.

## The checks

```
node tools/post-audit/blocks.js --only winsize        the live block (half a minute); inside check:selftest and check:visual too
node tools/post-audit/blocks.js <an older build> --only winsize
node tools/post-audit/winsize-mutate.js               the negative controls of runtime-test.js's dry run: eight
node tools/post-audit/winsize-mutate.js --live        and of the live block: five, one browser at a time (four minutes)
```

The live block (`tools/visual/winsize.js`) makes a phone's window 160 px shorter four times: as browsers do, with the message lost, with the height read stale, and pinched. `main`'s page fails ten of its checks, all in the two middle cases.

## Left open

- No iPhone has run it. If the fault comes back, a device report shows it: "viewport" and "drawn at" on its fourth line differ.
