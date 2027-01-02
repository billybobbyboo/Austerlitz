# The seven woods without a source go: PR 11 of the roadmap of 1 January 2027 (#154)

What changed and why: `CHANGELOG.md`, the entry of #154. The reading it stands on: `docs/pr11-woods-evidence/README.md` and the register's section S21.

| | |
|---|---|
| the landscape at 09:50, before and after | ![](woods-field.jpg) |
| the paper map at 09:00, before and after | ![](woods-paper.jpg) |

Left `main` at `966ac53` (md5 `89d62a161688f5b85f58a73b5022655f`), right this build (md5 `69bbe604612bcbc11b325e72c8b8bb03`). Chromium 159 with software drawing.

## Run it again

```
node tools/post-audit/woods-compare.js --dump <out.json>     in each build's root, after npm run build: its trees, buildings, cover and readings
node tools/post-audit/woods-compare.js <before> <after>      what moved and what did not
node tools/post-audit/woods-mutate.js                        the negative controls
```
