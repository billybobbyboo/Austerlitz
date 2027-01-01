# The prototypes

Two directions for the interface, and below them [the graphics study](#the-graphics-study).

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

## The graphics study

`graphics/`, six files for [GRAPHICS.md](../../GRAPHICS.md), loaded in the order of their numbers. Landscape only.

| file | what it does | leave parts out with |
|---|---|---|
| `1-woods.js` | crowns of twigs, orchards behind the farms, bushes at the banks, brown litter; drops the seven woods without a source with `window.VG={woods:true}` | `window.VG={crowns:false}`; also `gardens`, `banks`, `floor` |
| `2-roofs.js` | nave roofs, roof courses along the ridge, plastered gables, duller thatch and tile | `ARCH.off()` |
| `3-yards.js` | yards, garden strips, a soft dark seat round each building | `PLOTS.off()` |
| `4-water.js` | streams inside their ribbons, frayed margins, worn road edges, shadows on both | `window.PW={road:false}`, `PW_OFF()` |
| `5-ground.js` | strip fields, one family of soil colours, the fill light as on level ground, height above the surroundings, the rim | `window.PG={strips:0,fill:0,relief:0,rim:0}` |
| `6-light-and-troops.js` | daylight, fog and haze, the evening, the ice without the lamp, longer shadows; files and ranks, disorder, hanging cloths, bayonets; low smoke, no dust; with `cloud:1` the overcast evening | `window.GX={light:0,shadows:0,troops:0,smoke:0}` |

By hand, paste them one after another in the console of a large window. Or `node $T graphics G`. The look in the pictures sets the twigs, the stream margins and the woods as `tools/run.js` does.

**What they are not.** No tests, no phone switches, no review under "Whose eyes?". Culling is switched off for the longer shadows, and the smoke uses one draw call a puff, so the draw calls are more than a product would need. The horizon's line stays (F-46). Seen at six views on a desktop size and one on a phone's, in software drawing only. Files 1 to 5 were written by readers of the code who could not open a browser; I compiled and
judged them on the page, toned their colours down and mended the water's return from the paper map.
