# The two prototypes

Scripts laid over the unchanged page. They replace a few of its functions in memory, write no data and touch no file. They are evidence, not product code: an
implementation should take their arithmetic and tables, not their method.

| file | what it does |
|---|---|
| `common.js` | who is in each phase's action (`CAST`, and `CORE` for a phone), the places that matter (`PLACES`), display names, when the view turns early (`LEAD`), and the fit: the page's own Follow arithmetic for a given set of points |
| `a.js` | direction A, "One action in the frame". **The recommended version (C) is this with `window.PA={AZ:75}` set first**, which holds one heading all day. Its parts switch off separately: `cam:false`, `names:false`, `words:false`, `ui:false`. PR 1 alone is `{AZ:75,names:false,words:false,ui:false}` |
| `story.js` | one rule on top of the recommended version, loaded after `a.js`: "Next" or "Meanwhile" before a headline that has not begun or is about another fight, and every event's box with its own people (F-31, PR 2) |
| `b.js` | direction B, "The fixed stage" |

To look at one by hand: open the page, close the first card, open the browser's console, paste `common.js`, set `window.PA` if wanted, then paste `a.js`. Reload to be rid of it. Or:
`node docs/ui-ux-audit-2026-12-31-dcf01b4/evidence/tools/run.js phases C`.

**What they do not do.** No "Names: all" switch (A), no panel tabs (B; a formation's dossier still opens from its name), no change to the paper map, no fold of the tablet's text (`run.js tablet` uses a stand-in), no second event box on a phone, no tests, no reduced-motion review, no "Whose eyes?" review beyond asking the
page's own `readHidden`. Because `a.js` recognises a phase's camera by its array, it also changes six themes and three tour stops that share one; `b.js` replaces every preset view, vantages and Overview included. The roadmap's PR 1 must do neither.

The lists of who is fighting are my reading of the page's own phase texts and events: a design choice, not a claim about history. At 10:30 Rivaud stands beside Caffarelli because who took Blasowitz is disputed.
