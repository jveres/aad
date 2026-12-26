# AAD: Project Checkpoint

A part of [the AAD guide](../aad.md), which holds its version. Read this part in
full before you assess or do a project checkpoint.

## Project Checkpoint

A project checkpoint records current state and reduces the live tree. The live
tree is the tracked content at a revision. Git retains the historical detail.
A milestone, such as a release, can trigger a checkpoint. A tag or a summary
alone does not complete one.

The result must present the current system and the information needed to work
on it. Keep maintained code and tests, current configuration, concise guidance,
active work, and recovery summaries. Archive superseded implementations, obsolete
tests and fixtures, completed trial code, historical experiment detail, and
replaced proposals in Git. Do not keep a second archive directory in the live
tree. Old material does not stay live merely because another old artifact
depends on it. Assess and archive that group together.

Use ordinary commits. Do not rewrite history, force-push, or delete branches,
tags, private runtime data, or external storage as part of this activity.
Those actions require separate scope and authorization.

Engineering guidance defines assessment triggers, size budgets, measurement
commands, record locations, ID allocation, and recovery checks. Consider
knowledge size, closed-task count, record size, startup reading cost, elapsed
time, phase changes, and difficulty finding current sources. Triggers request
assessment. They do not authorize removal or completion of unfinished tasks.
Record why no safe reduction is available when that is the assessment result.

Track checkpoint execution as a separate goal. The whole project need not be
idle. Select a closed part of its history that does not obstruct active work.
Before removal, record the scope, baseline revision, candidate paths, and numeric
reduction target. Include required integrity checks in the success criteria.

Keep these records live:

- Current accepted rules, requirements, decisions, and operating instructions.
- Tasks in `todo`, `in_progress`, or `review`, and proposed decisions.
- Current findings and instructions needed to continue or review unfinished work.
- Current code, tests, build inputs, licenses, and supported operating assets.
- Source ledgers and checkpoint recovery mappings.

Correct affected live guidance within the explicit checkpoint scope. Do not
remove a task reference to make its evidence eligible. Do not retire supported
behavior through an artifact cleanup. Include necessary behavior changes in
separately authorized work.

An unfinished task does not require every historical source or test harness to
remain live. Preserve its goal, current state, next action, unresolved findings,
and exact recovery links. Historical evidence can reside in Git if that live
record remains sufficient for continuation and review. Keep a file live when
current work must edit or execute it. Keep regressions that still protect the
current implementation, even if they were first written for an older version.

If the user authorizes retirement of an earlier system, archive its code, tests,
fixtures, and operating instructions together. Update entry points and required
checks to describe only the retained system. Verify the retained system before
claiming completion. Do not preserve an obsolete demo solely to keep its tests
passing. Archive its result and the reason for retirement instead.

Summarize eligible historical material in a checkpoint record. Keep completed
task files under the retention rule in section 5. Record these details:

- Date, task, scope, trigger, and baseline commit.
- Current accepted state, remaining uncertainties, and links to live sources.
- Every removed or shortened path and its record ID, when present.
- Its purpose, outcome, limitations, replacement, and exact source commit/path.
- Measurement commands, prerequisites, before/after results, and exclusions.
- Recovery results and review evidence under the existing project policy.
- The resulting revision, or its identity as the commit containing the record.

Several files can share a summary. Enumerate each path and preserve distinct
results. Retain rejection reasons and untested claims as such. Do not include
private originals or secrets in summaries.

Prove that original content is recoverable from shared history or declared
durable storage. Use immutable commit IDs, not branch names alone. Source
commits that remain ancestors of the published default branch need no extra
archive branch. A local reflog or unpushed commit does not establish recovery.
LFS objects, submodules, and external artifacts need their own retention checks.
Document how a shallow checkout retrieves missing history.

Repair links, indexes, and references to removed live files. Historical pointers
must identify the original path and a reachable source revision. Keep recovery
mappings available after later checkpoints. Current rules retain their accepted
sources; a historical summary does not override them.

Measure the complete result, including new summaries, indexes, and tooling.
Report tracked content bytes and file counts for the whole tree and chosen
scopes. Report startup reading cost with a defined source list and method.
Exclude `.git`, ignored dependencies, caches, and runtime data from these
counts. Report growth as well as reduction. Moving content to another live
directory is not a size reduction. Git history retains removed content, so
smaller full clones are not an implied result.

Use existing review, approval, and publication rules. This activity adds no
approval role or bypass. Apply task change categories by meaning. Routine task
updates can share a publication with checkpoint changes. Required recovery
records must exist in the same candidate or already be published when tasks
link to them. Remove old evidence only after live references no
longer require it. Keep each intermediate shared revision valid. Recheck changed
baselines before publication.

Completion requires the agreed reduction, recoverable history, valid links and
task records, faithful summaries, and passing checks for affected behavior.
Do not claim a checkpoint merely because a summary or tag exists. If reduction
is blocked, retain the finding and next action without claiming completion.

### Checkpoint Publication Example

Suppose a checkpoint replaces a historical trial report referenced by T-014.
The task remains live and unfinished. Use valid publications:

1. Prepare the summary and exact recovery reference. Check the summary against
   the recoverable original.
2. In one combined publication, add the summary, update the task reference in a
   separate commit, remove the old report, and repair other references. Preserve
   the task's goal, current findings, and next action. Validate the whole result.
3. Measure the result and run recovery, link, and affected behavior checks.
   Propose completion separately through the task-only approval path.

If shared references change during this sequence, reassess affected removals.
Each merge must remain valid on its own. The example adds no approval bypass.
