# The stale pull request labels, corrected

PR 0 of the December 2026 plan, 27 December 2026. Each pull request's state was read from GitHub that day (`GET /repos/{owner}/{repo}/pulls/{number}`): all 128
are closed and merged, so every label calling one a draft, "for review" or "not merged" was out of date. Nothing else in either file was changed.

From now on a status line gives the pull request's number and does not say "draft" or "not merged": GitHub holds that (`CLAUDE.md`, "Finishing a task").

## `CHANGELOG.md`: 15 corrections, each inside its entry's status paragraph

The line numbers are those of `main` at `0dac70d`.

| line | pull request | merged | said | says |
|---|---|---|---|---|
| 5 | #128 | 2026-12-27, `0dac70d` | on `claude/awesome-ptolemy-v2n58a`, a draft pull request into `main`, for review, not merged. | merged into `main` (#128, `0dac70d`); built on `claude/awesome-ptolemy-v2n58a`. |
| 931 | #117 | 2026-12-22, `8d50d98` | on `claude/intelligent-cannon-l1v94t`, a draft PR into `main`, for review, not merged. | merged into `main` (#117, `8d50d98`); written on `claude/intelligent-cannon-l1v94t`. |
| 954 | #116 | 2026-11-18, `92e05b8` | on `claude/paper-plate-presentation-11l8zs` (from `main` at `78ba837`, #115's merge), a draft PR into `main`, for review, not merged. | merged into `main` (#116, `92e05b8`); built on `claude/paper-plate-presentation-11l8zs` (from `main` at `78ba837`, #115's merge). |
| 1016 | #115 | 2026-11-17, `78ba837` | on `claude/great-hopper-fsyck2` (from `main` at `2b3e747`, #114's merge, which contains #113's `81d7b04`), a draft PR into `main` (#115), for review, not merged. | merged into `main` (#115, `78ba837`); built on `claude/great-hopper-fsyck2` (from `main` at `2b3e747`, #114's merge, which contains #113's `81d7b04`). |
| 1065 | #114 | 2026-11-17, `2b3e747` | on `claude/gallant-feynman-gok1g7` (restarted from `main` at `81d7b04`, #113's merge), a draft PR into `main` (#114), for review, not merged. | merged into `main` (#114, `2b3e747`); written on `claude/gallant-feynman-gok1g7` (restarted from `main` at `81d7b04`, #113's merge). |
| 1213 | #112 | 2026-11-15, `9d6b374` | on `claude/magical-bohr-n7pllo`, a draft PR into `main`, for review, not merged. | merged into `main` (#112, `9d6b374`); built on `claude/magical-bohr-n7pllo`. |
| 1371 | #111 | 2026-11-15, `72cc626` | on `claude/austerlitz-ux-step-1-4cxrhk`, a draft PR into `main`, for review, not merged. | merged into `main` (#111, `72cc626`); built on `claude/austerlitz-ux-step-1-4cxrhk`. |
| 1498 | #109 | 2026-11-14, `5382a60` | on `claude/admiring-dirac-m1syqs`, a draft PR into `main`, for review, not merged. | merged into `main` (#109, `5382a60`); written on `claude/admiring-dirac-m1syqs`. |
| 3156 | #85 | 2026-11-07, `ca50cfe` | WP-15's first batch, is draft PR #85 (no data; | WP-15's first batch, is PR #85, merged (no data; |
| 5126 | #64 | 2026-10-23, `d86835e` | written on `claude/festive-wozniak-vsbtqr` (draft PR #64), for review. | written on `claude/festive-wozniak-vsbtqr` (PR #64); merged into `main` (`d86835e`). |
| 5361 | #60 | 2026-10-22, `a8afeec` | built on `claude/upbeat-hamilton-y9utq8` (draft PR #60, after the decisions' record), for review; owner questions 231-234 open. | built on `claude/upbeat-hamilton-y9utq8` (PR #60, after the decisions' record); merged into `main` (`a8afeec`); owner questions 231-234 decided on 22 October 2026. |
| 5437 | #59 | 2026-10-21, `a107472` | written on `claude/upbeat-hamilton-y9utq8` (draft PR #59), for review. | written on `claude/upbeat-hamilton-y9utq8` (PR #59); merged into `main` (`a107472`). |
| 5485 | #58 | 2026-10-21, `7437dcc` | done on `claude/magical-rubin-vahnny` (PR #58), for review. | done on `claude/magical-rubin-vahnny` (PR #58); merged into `main` (`7437dcc`). |
| 6124 | #53 | 2026-10-17, `4039a74` | done on `claude/adoring-gauss-ubfas9` (draft PR #53); merged (#53), | done on `claude/adoring-gauss-ubfas9` (PR #53); merged (#53), |
| 6723 | #52 | 2026-10-15, `1e53e81` | done on `claude/nice-dijkstra-mdyu2w` (draft PR #52); merged (#52). | done on `claude/nice-dijkstra-mdyu2w` (PR #52); merged (#52). |

Read and left as they are:

- Line 5075 (Stage 8's PR 8A): "Implementation PR 8B (decisions 239 and 241) follows as a draft PR stacked on this branch." It is the body of an entry, not its
  status line, and an entry's words are not changed. PR 8B is #66, merged on 2026-10-24 (`95fa28a`).
- Lines 1482, 1546 and 3883 quote what an older status line said. The other lines with the word "draft" use it in another sense.

## `docs/HISTORY.md`: 15 corrections, all in "Current state"

The line numbers are that file's; none moved. Its first line now says that these labels were corrected.

| line | pull request | merged | said | says |
|---|---|---|---|---|
| 733 | #52 | 2026-10-15, `1e53e81` | (draft PR #52, for review) | (PR #52, merged, `1e53e81`) |
| 740 | #53 | 2026-10-17, `4039a74` | (draft PR #53, for review) | (PR #53, merged, `4039a74`) |
| 775 | #60 | 2026-10-22, `a8afeec` | begun on the owner's word of 21 October 2026; draft PR #60  | begun on the owner's word of 21 October 2026; PR #60, merged,  |
| 813 | #69 | 2026-10-27, `2f41819` | (draft PR #69 into `main`, for review) | (PR #69 into `main`, merged) |
| 820 | #70 | 2026-10-27, `94d6e46` | (draft PR #70 into `main`, for review) | (PR #70 into `main`, merged) |
| 833 | #71 | 2026-10-28, `51d4a15` | (draft PR #71 into `main`, for review) | (PR #71 into `main`, merged) |
| 854 | #73 | 2026-10-30, `b7fb67a` | (draft PR #73 into `main`, for review) | (PR #73 into `main`, merged) |
| 864 | #74, #75, #76 | 2026-10-30, `72c7e1b`; 2026-10-30, `c7de7a2` (into its parent branch); 2026-10-30, `c706c96` (into its parent branch) | built as three stacked draft pull requests from `main` at `b7fb67a`, for review, not merged: 8I | built as three stacked pull requests from `main` at `b7fb67a`, all merged since: 8I |
| 869 | #77 | 2026-10-31, `141f890` | draft PR #77 into `main`, for review, not merged) brings | PR #77 into `main`, merged) brings |
| 879 | #78 | 2026-11-01, `c2adefe` | (a draft PR into `main`, for review, not merged). | (PR #78 into `main`, merged). |
| 900 | #89, #90, #91 | 2026-11-09, `d56764f`; 2026-11-09, `496086c`; 2026-11-09, `0c917db` (into its parent branch) | was built as three draft PRs from `main`: | was built as three PRs from `main`: |
| 938 | #109 | 2026-11-14, `5382a60` | is on `claude/admiring-dirac-m1syqs`, a draft PR: of the 158 findings | is merged (#109, `5382a60`): of the 158 findings |
| 964 | #114 | 2026-11-17, `2b3e747` | `reading.txt`; a draft PR, records only) | `reading.txt`; PR #114, merged, records only) |
| 971 | #115 | 2026-11-17, `78ba837` | is on `claude/great-hopper-fsyck2`, draft PR #115 into `main`, for review, not merged (the owner | is on `claude/great-hopper-fsyck2`, PR #115 into `main`, merged, `78ba837` (the owner |
| 1028 | #128 | 2026-12-27, `0dac70d` | are on `claude/awesome-ptolemy-v2n58a`, a draft PR into `main` (#128), for review, not merged; | are merged into `main` (#128, `0dac70d`); |

## Seen elsewhere, not changed

`docs/ROADMAP_FINAL_AUDIT.md` (its status of 13 November 2026) still calls the closing re-verification a draft; it is #109, merged. That plan is done, and this task
names only the two files above.
