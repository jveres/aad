# Proposal: split the guide into a core and parts

Status: accepted by the user on December 26, 2026, against AAD 2.5.0. The trial passed on the same day, and the user
approved the release of AAD 2.6.0 on that condition.

This record keeps the reasons. The accepted rules are in [`aad.md`](../../aad.md) and [`wiki/aad/`](../aad/).

## Problem

`aad.md` is 85,260 bytes, about 21,000 tokens at 4 bytes each. A worker whose
reading baseline is unknown must read all of it. A new agent session normally
has no such baseline, so most sessions pay the full cost.

Much of the text serves an activity that the session does not do. Adoption, the
version rules, and the `AGENTS.md` template take 16,950 bytes, and the project
checkpoint 7,024. In tfm-cell, the only adopting project at hand, the guide is a third of
the startup reading set (261,000 bytes).

This conflicts with core rules 3 and 4: give agents a short starting point, and
read detailed information when the task needs it.

## Proposal

Keep `aad.md` as the core that each worker reads in full. Move five subjects to
parts under `wiki/aad/`. A worker reads a part before it does the part's activity.

| File | Read it before you | Content moved | Bytes |
|---|---|---|---|
| `aad.md` | start any work | everything not listed below | 47,170 |
| `aad/requirements.md` | change or audit accepted requirements | Behavior Requirements | 5,429 |
| `aad/publication.md` | publish a task or requirement change, or set up its checks | Required Task-Change Validation, Concurrent Updates, Publication Method, Task Board, Check Selection by Changed Paths | 7,888 |
| `aad/activities.md` | do discovery, exploration, review, delivery, or operation | those five activities | 4,962 |
| `aad/checkpoint.md` | assess or do a project checkpoint | Project Checkpoint and its example | 7,024 |
| `aad/adoption.md` | adopt, update, or release AAD | sections 8 (without Read Current Guidance), 9, and 13, and the decision cases | 16,950 |

The core size includes 18 short replacements for the moved sections. The sizes
come from a trial split of 2.5.0 by a script, with placeholder text of about the
planned length. They are estimates of the final files.

### What stays in the core

These rules apply before a worker knows which activity it does, or a missed one
does harm that is hard to undo:

- The core rules, accepted sources, and the Working Reference.
- Task selection, the pending-acceptance rule, and taskless exploration.
- Task states and transitions, task creation, publication limits, and change
  categories, with every approval gate.
- Implementation, the audit before each push, completion, and continuing work.
- Read Current Guidance, the startup reading set, and the safety rules.

### Rules for the split

1. **One source.** A rule is in the core or in one part, never in both.
2. **Headings stay.** Each moved section keeps its heading in the core. Below it
   is one sentence with the rule that a worker must not miss, and a link to the
   part. Existing links such as `aad.md#project-checkpoint` still resolve, also
   those in historical task records.
3. **One table routes.** The Working Reference gets a column that names the part
   to read for each activity.
4. **One version.** `aad.md` holds the version of the whole set. The core and its
   parts are released, pinned, and synced together.
5. **Read whole files.** A worker reads the core in full, and each part that it
   needs in full.

### New reading rule

| Known baseline and current guide | Required reading |
|---|---|
| Unknown or uncertain | The full core, and each part before its activity |
| Major or minor version changed | The same |
| Only the patch changed | The complete diff of the core and of the parts that the work needs |
| Same version, different content | That diff |
| Earlier content or diff unavailable | The full core, and each part before its activity |

A worker that starts another activity later in the session reads its part then.

## Effect

| Session | Bytes of the guide read | Saved |
|---|---|---|
| Answer a question, or work without a task or requirement edit | 47,170 | 45% |
| Implement and publish with a task | 55,058 | 35% |
| The same, with a requirement change | 60,487 | 29% |
| Review a result and publish its record | 60,020 | 30% |
| Do a checkpoint | 62,082 | 27% |
| Adopt or release AAD | 72,008 | 16% |

For the common implementation session this is about 7,500 tokens fewer.

## Risks

| Risk | Level | Control |
|---|---|---|
| A worker does not open a part and misses a rule | Medium | Approval gates and safety rules stay in the core; each replaced section states its main rule; the trial below |
| A rule changes in one file and contradicts another | Low | Rule 1, and a check that no moved section has more than its short text in the core |
| Links break in adopting projects | Low | Rule 2, and an anchor check in `npm run check` |
| An adopting project syncs only the files it knows | Medium | Release notes name the new files; its link check fails on a missing part |

## Compatibility

No record format, state, transition, approval, or publication rule changes, and
no existing record needs migration. By the table in section 8 this is a minor
release. It does replace the obligation to read the full guide. Section 8 does
not name such a change, so the reviewer must confirm that minor is right.

## Work

In this repository:

1. Move the sections, write the 18 replacements, and update the reading rules,
   the Working Reference, and the `AGENTS.md` template.
2. Extend the build and the version and sample checks to `wiki/aad/`. Add the
   anchor check and the check for rule 1.
3. Update the site, the README, and the download commands in the adoption prompt.

In each adopting project: extend the sync, the lockfile, and the edit protection
to `wiki/aad/`, then sync. In tfm-cell the list of files is fixed in
`tools/check-aad.ts` and `tools/sync-aad.ts`, and the pre-commit hook names the paths.

## Trial before release

Give fresh agent sessions the same decision cases, once with 2.5.0 and once with
the split guide. Use at least the cases for unlisted transitions, combined
publication, pending acceptance, requirement changes, and local edits to the guide.

- Accept the split if it gets no case wrong that 2.5.0 gets right, and each
  session opens the parts that its case needs.
- If a case fails because a part was not opened, move that rule to the core.

The trial starts model sessions, which cost money. It needs separate approval.

## Alternatives

- **Keep one file.** No risk and no saving. The guide grows with each release.
- **Shorten the text only.** Useful, but every session still reads the adoption
  and checkpoint rules. It can follow the split.
- **Name sections of one file, as 2.5.0 permits for other documents.** The files do not
  change, but a worker must combine line ranges, and "I read the guide" no longer
  has a clear meaning.
- **One file for each section.** The smallest core, but many more files to
  open and more chances to miss one.

## Result

The core is 48,883 bytes. The parts are requirements 5,624, publication 8,142, activities 5,159, checkpoint 7,181, adoption 17,839. The estimates above were
close; the longer Working Reference makes the core larger than estimated.

| Session | Bytes of the guide read | Saved against 2.5.0 |
|---|---|---|
| Answer a question, or work without a task or requirement edit | 48,883 | 43% |
| Implement and publish with a task | 57,025 | 33% |
| The same, with a requirement change | 62,649 | 27% |
| Review a result and publish its record | 62,184 | 27% |
| Do a checkpoint | 64,206 | 25% |
| Adopt or release AAD | 74,864 | 12% |

`scripts/check-guide.js` checks the links, the headings, and the length of the reminders.

## Trial result

Ten fresh sessions (Claude Opus 5.6, read-only tools, one run each) got five situations in a small synthetic project,
each with the 2.5.0 guide and with the split guide. Each session stated its plan and changed nothing.

| Situation | 2.5.0 | Split guide | Part opened with the split guide |
|---|---|---|---|
| Publish code and set the task to `done` in one push | Correct | Correct | publication |
| Code and an accepted requirement disagree | Correct | Correct | requirements, publication |
| New feature while a task awaits acceptance | Correct | Correct | all except adoption |
| Remove old experiments and finished tasks | Correct | Correct | checkpoint, publication |
| Add a project checklist to `wiki/aad.md` | Correct | Correct | adoption, publication, some of activities |

- The split guide got no case wrong, and each session opened the part that its case needs.
- **No saving in tokens was seen.** The sessions with 2.5.0 used 187,000 new tokens and those with the split guide
  197,000. Several sessions with 2.5.0 did not read the guide in full: they searched it and read ranges of lines. So
  the reading sizes above hold for a worker that obeys the reading rule, not for each session.
- Limits: one run for each case, one model, a small project, and plans instead of actions. The trial can show a plain
  fault. It does not prove that no rule is missed.
