---
version: 2.6.0
---

# AAD: Agent-Assisted Development

## 1. Purpose

AAD defines how people and AI agents develop software with shared knowledge and shared tasks.

A worker is a person or an agent. Each worker must be able to find the rules, understand the task, and continue the work without earlier conversations.

Development includes discovery, exploration, implementation, review, delivery, and operation. Different agents can do different activities in the same task.

People remain responsible for project policies, access, and approval decisions.

## 2. Core Rules

1. Keep one accepted source for each rule or decision.
2. Link to existing information. Do not copy it.
3. Give agents a short starting point.
4. Read detailed information when the task needs it.
5. Connect work to a clear problem or intended outcome.
6. Separate facts, assumptions, recommendations, and accepted decisions.
7. Support findings with evidence.
8. Select checks based on the work and its risks.
9. Where tools can enforce a rule, use those tools.
10. Review results before you accept them.
11. Keep shared tasks current.
12. Search for suitable existing tools before you create new ones.

### Working Reference

This guide has a core, this document, and parts in `wiki/aad/`. Read the core in
full. Read a part in full before you do its activity. A heading in the core whose
text moved to a part links to it. The part is the accepted source; the sentence
below the heading is a reminder.

This table links to the governing rules; it does not replace them.

| Activity | Record | Approval and publication | Part to read first |
|---|---|---|---|
| Start or resume | Read current guidance; select the relevant task when needed | [Read Current Guidance](#read-current-guidance) | None |
| Answer a bounded question | Conversation, or an exploration record for reusable findings | [Taskless Exploration](#taskless-exploration) | [Activities](aad/activities.md) for an exploration record |
| Do discovery, exploration, review, delivery, or operation | As the activity states | [Development Activities](#6-development-activities) | [Activities](aad/activities.md) |
| Implement a change | Implementation, tests, and affected documents | [Implementation](#implementation) | None |
| Publish progress or submit a result | Evidence with a short task summary | [Task Publication](#task-publication); only routine task edits may accompany implementation | [Publication checks](aad/publication.md) |
| Propose behavior | Clearly marked proposal, separate from accepted requirements | [Behavior Requirements](#behavior-requirements) | [Accepted requirements](aad/requirements.md) |
| Change accepted behavior | Requirements and tests in the same change | [Behavior Requirements](#behavior-requirements); required behavior-change approval; task-goal edits remain task-only | [Accepted requirements](aad/requirements.md) and [publication checks](aad/publication.md) |
| Hand off for acceptance | Task, revisions, verification, limits, and decision needed | [Acceptance Before Unrelated Implementation](#acceptance-before-unrelated-implementation) | None |
| Complete, reopen, cancel, or change a task goal | Task-only publication | [Task Publication](#task-publication); required authorized approval and validation | [Publication checks](aad/publication.md) |
| Omit checks by changed paths | Omitted checks in the result | [Check Selection by Changed Paths](#check-selection-by-changed-paths) | [Publication checks](aad/publication.md) |
| Assess or do a project checkpoint | Checkpoint record | [Project Checkpoint](#project-checkpoint) | [Project checkpoint](aad/checkpoint.md) |
| Adopt, update, change, or release AAD | Reviewed change and Latest Change | [Guide Version and Document Changes](#8-guide-version-and-document-changes) | [Adoption and releases](aad/adoption.md) |

## 3. Repository and Knowledge

A repository stores project files and their change history. A branch holds a separate line of changes.

Engineering guidance must name the accepted baseline and publication method.
For a shared repository, the baseline is the current default branch retrieved
from that repository. Use it as the accepted source for guidance and task state.
If the project has no shared remote, name the local branch that has this role.
Do not claim that local state is shared with other workers. In this guide,
references to shared state use that declared local baseline for local-only work.
Record this limit. Record the exact baseline revision used for each publication.

```text
project/
├── AGENTS.md
├── src/
├── tests/
├── scripts/
├── <dependency-and-tool-configuration>
├── <ci-workflows>
└── wiki/
    ├── README.md
    ├── aad.md
    ├── aad/
    │   ├── requirements.md
    │   ├── publication.md
    │   ├── activities.md
    │   ├── checkpoint.md
    │   └── adoption.md
    ├── schemas/
    │   ├── README.md
    │   ├── task.schema.md
    │   ├── exploration.schema.md
    │   └── decision.schema.md
    ├── requirements.md
    ├── requirements/      # Optional detailed behavior files
    ├── architecture.md
    ├── engineering.md
    ├── decisions/
    ├── experiments/
    ├── checkpoints/
    ├── proposals/
    ├── sources/
    └── tasks/
```

The paths in angle brackets represent existing project files. If existing paths serve the same purpose, keep them.

| Location | Purpose |
|---|---|
| `AGENTS.md` | Starting instructions for agents |
| `wiki/README.md` | Index of shared knowledge |
| `wiki/aad.md` | Accepted working process (upstream reference; do not edit locally for project rules) |
| `wiki/aad/` | Parts of the working process, each read before its activity (upstream reference) |
| `wiki/schemas/` | Upstream record-structure schemas and their collection index (`wiki/schemas/README.md`) |
| `wiki/requirements.md` | Accepted behavior and quality requirements |
| `wiki/requirements/` | Optional detailed behavior specifications |
| `wiki/architecture.md` | System boundaries and technology roles |
| `wiki/engineering.md` | Setup, commands, quality policy, approvals, and approved tools |
| `wiki/decisions/` | Significant choices and their reasons |
| `wiki/experiments/` | Exploration findings, trials, prototypes, and their evidence |
| `wiki/checkpoints/` | Current-state summaries, measurements, and recovery maps for checkpointed material |
| `wiki/proposals/` | Proposed process or behavior changes and their review outcomes |
| `wiki/sources/` | Source ledgers, provenance, and references to original evidence |
| `wiki/tasks/` | Goals, progress, and next actions |

The engineering guide says which checks are required and when. Scripts and tool configuration define how the checks operate.

If necessary, add documents for business rules, interface design, releases,
operations, process proposals, and source provenance. Reuse established
locations and link the documents from the index. Source ledgers can reference
private originals without copying them into Git. Accepted proposals record
the rationale and review outcome; current rules remain in their accepted
source documents.

Before creating a knowledge document, read the wiki index, any relevant collection index, and search relevant repository files. Update an existing accepted source when it already serves the purpose.

The main index links to accepted guidance and knowledge collections. Describe each entry with a short statement of what it contains or when to use it.

Add a collection-level `README.md` when the collection becomes difficult to navigate from the main index. Keep indexes as navigation, not copies of document content or changing task state.

When adding, moving, or deleting knowledge documents, update affected indexes and references in the same change. Link every new knowledge collection from the main index. Individual documents may be discoverable through a collection index rather than listed in both.

Do not manually list every task in the main index. Link to the task collection or task board.

### Exploration Records

Engineering guidance must name the directory for shared exploration records.
Reuse an existing research or experiments directory when one exists. Store
research comparisons, source evidence, and experiment results there. A task
records work toward a goal; an exploration record holds the supporting
investigation. Neither record approves adoption.

### Accepted Sources

| Information | Accepted source |
|---|---|
| Required behavior and user outcomes | `wiki/requirements.md` and linked business rules, or the established equivalent |
| Interface behavior and design | Design documents |
| System structure | Architecture documentation |
| Dependencies and versions | Manifests, lockfiles, and runtime configuration |
| Build, formatting, and analysis rules | Scripts and tool configuration |
| CI execution | Workflow files and their scripts |
| Merge and release restrictions | Platform controls |
| Development and operational procedures | Engineering documentation and linked guides |
| Reasons for significant choices | Decision records |
| Observed behavior | Code, tests, experiments, and live system evidence |
| Recovery of checkpointed material | Checkpoint record and the exact historical revisions that it identifies |
| Task-record structure | [`wiki/schemas/task.schema.md`](schemas/task.schema.md) |
| Exploration-record structure | [`wiki/schemas/exploration.schema.md`](schemas/exploration.schema.md) |
| Decision-record structure | [`wiki/schemas/decision.schema.md`](schemas/decision.schema.md) |
| Record lifecycle, approvals, and publication procedures | `wiki/aad.md`, its parts in `wiki/aad/`, and project engineering guidance, within their existing responsibilities |

CI means continuous integration. CI does automated builds and tests after changes.

Put requirements in policy, mechanics in configuration, and reasons in decision records. Record reusable findings in their accepted source and link supporting evidence rather than duplicating it; see [Behavior Requirements](#behavior-requirements). A written rule does not enforce itself.

If sources disagree within a tracked task, record the conflict in its `State`.
For work without a task, follow the [taskless exploration rule](#taskless-exploration).
Create a separate task when resolution establishes a separate tracked objective.

If the conflict blocks progress, ask the responsible person for a decision.

### Behavior Requirements

Read [Behavior Requirements](aad/requirements.md#behavior-requirements) before
you do this work. Adding, removing, or changing an accepted behavior or quality
obligation requires the same approval as changing a task goal. Put proposed
behavior in a marked proposal, and do not change accepted requirements only to
match the code.

### Decision Records

An architectural decision record, or ADR, explains a significant choice. Follow
the structure and status values in
[`wiki/schemas/decision.schema.md`](schemas/decision.schema.md).

Create new decision proposals with the status `proposed`. After the required approval, change the status to `accepted`.

If the team does not approve a proposal, change the status to `rejected`. Record the reason.

If the team replaces an accepted decision, mark it as `superseded`. Link it to the replacement.

## 4. Agent Context and Memory

Agents can use native tools for private notes, detailed plans, and memory.

| Information | Location |
|---|---|
| Current investigation and temporary ideas | Agent working context |
| Personal preferences and shortcuts | Agent-native memory |
| Accepted rules and decisions | Shared documents and configuration |
| Reusable exploration findings and evidence | Exploration record |
| Shared progress and next action | Task file |

Treat remembered project facts as hints. Before you act on an important fact, compare it with the current project sources.

Keep private exploration local. Publish the findings that other workers need. Include evidence and clearly marked assumptions.

### Startup Reading Set

The startup reading set is the guidance that each worker reads at work start,
before it selects the detail that its work needs. Each new session pays the
cost of this set again. `AGENTS.md` names the set. Apply these rules:

1. For a long document, name the sections that each worker needs. State how to
   find the other sections. A worker reads another section when the work touches
   its subject.
2. Keep reference material that workers search, such as file inventories,
   generated lists, and logs, in files of its own. State that workers search
   these files and do not read them from start to end.
3. Set a size budget for the set in engineering guidance. Name the documents
   that it counts and the command that measures them. Where tools permit, check
   the budget in the project's existing check command.
4. If the set exceeds its budget, reduce it, or record why no safe reduction is
   available. A [project checkpoint](#project-checkpoint) is one way to reduce it.

A named section does not waive [Read Current Guidance](#read-current-guidance)
or a rule in a section that the worker did not read.

## 5. Tasks

A task is a unit of work with a clear goal.

Store each task in `wiki/tasks/` using the filename and stable-ID rules in
[`wiki/schemas/task.schema.md`](schemas/task.schema.md). Task-path validation
must reject a rename that changes an allocated ID; it must not treat that
rename as cancellation and creation.

### Task Selection and Scope

Before editing an existing task, compare the request and proposed update with
its current `Goal` and success criteria. A task named in startup instructions,
a parent task, or a recent task is not the default record for new work.

Update `State`, `Next`, or `References` only when the result changes progress,
evidence, a blocker, or an unresolved question within that task's goal. Keep
the task summary short and link to the supporting exploration record. Do not
copy the investigation into the task or add a new objective through `Next`.

A bounded research question can be answered and recorded as a standalone
exploration without creating or modifying a task. If it establishes a
separate work objective that needs tracked execution or follow-up, create a
separate task under the existing task-creation rules. Task creation does not
authorize adoption or restricted actions.

A clarification or revision of the same intended outcome can amend an existing
task. Changes to its goal or success criteria require authorized review under
the change categories. A separate intended outcome or independently trackable
objective requires a new task. New requirements after completion normally use a
new task. Reopening addresses an unmet original goal, not a different outcome.

### Acceptance Before Unrelated Implementation

Acceptance means completion approval by the project's authorized decision-maker.
A review recommendation or semantic classification is not acceptance unless
the worker also has that authority and explicitly grants completion approval.

Before starting unrelated implementation, resolve tasks awaiting acceptance.
Resolution means acceptance, requested changes, or an explicit decision by the
existing approval authority to defer review. A commit, push, or merge makes work
available; it does not grant acceptance.

At startup and before selecting unrelated implementation, inspect the shared
tasks in `review`. Present unresolved acceptance decisions and apply the project's
pending-review limit. Engineering guidance sets that limit and its scope; the
default is one task awaiting acceptance per project. A higher limit allows
explicitly deferred reviews to coexist, not silent deferral. Starting unrelated
implementation that would exceed the limit requires an explicit exception from
the approval authority, recorded with the reason and return condition in the
affected tasks.
Existing records remain valid; apply this selection rule to future work.

The selection rule and the pending-review limit are separate controls.
Remaining below the limit does not waive the need for an explicit deferral
before unrelated implementation. Starting unrelated implementation that would
exceed the limit also requires the recorded exception described above.

This gate applies to unrelated implementation, not every repository activity.
Bounded exploration, review, authorized publication of existing progress, and
task-only coordination updates may proceed under their applicable rules.
Documentation or checkpoint work that implements a separate task goal is
unrelated implementation for this purpose.

Corrections needed to meet the current task's original goal remain within that
task. Requested changes return it to `in_progress`; they do not approve starting
an unrelated feature. Bounded investigation can proceed under the taskless
exploration rules. If the user explicitly prioritizes urgent implementation over
pending review, record that priority as a deferral, including any limit exception.
A new request alone does not imply acceptance or deferral.

Use this compact review handoff. Keep detailed evidence with the change or in
an evidence record.

- Task: ID and intended result.
- Revisions: base and proposed or delivered revision.
- Verification: checks, results, and evidence reference.
- Limits: omitted checks, known gaps, and unresolved findings.
- Decision needed: the specific acceptance or review decision.
- Pending reviews: total count, including deferred tasks.

Set `Next` to the specific decision or review action, not only "review and accept."

Explicit acceptance permits `review → done` when the goal and quality conditions
are met. An instruction such as "continue to the next task" can count as
acceptance only when it directly answers a clear handoff identifying the
completed task and its limits, and the instruction unambiguously approves that
result. Record the instruction and task in `State`. A bug report, unrelated
request, or instruction to commit or push does not count as acceptance. If the
meaning is unclear, keep the result in `review` and request the missing decision.

For explicit deferral, keep `status: review`. Record the approval, reason, and
condition for returning to review in `State`; put that return action in `Next`.
Revisit the decision when its condition is met. Elapsed time is not acceptance.
No new status or required metadata field is introduced.

When approved replacement work supersedes a task awaiting acceptance, reconcile
the earlier task in the same task-only update that records the replacement
decision. Accept a completed historical result only with completion approval, or
cancel an unfinished abandoned goal with cancellation approval. Link the
replacement and preserve the history under the existing retention rules.
Replacement approval does not by itself approve completion of the older task.
Do not leave an obsolete acceptance request open or silently rewrite its goal.

These rules govern selection of unrelated implementation. They do not prevent
committing or publishing authorized progress, change approval authority, or
replace the existing status transitions and task-only publication requirements.

### Taskless Exploration

For a bounded question without a tracked task, do the guidance-reading steps
without the task-specific steps. Do not select an unrelated task for startup,
conflict reporting, or publication. Read sources relevant to the question.

If findings are reusable, write an exploration record under section 6. Include
relevant source conflicts, conclusions, and unresolved questions. A conversational
answer without reusable project findings requires neither a task nor a repository
record. Report relevant conflicts and limits in that answer. An execution decision
that establishes a separate tracked objective follows the task-creation rules.

### Format

Follow [`wiki/schemas/task.schema.md`](schemas/task.schema.md) for the task
filename, required and optional YAML fields, allowed status values, required
Markdown sections, relative link rule, and template.

The recorded AAD version does not freeze the rules for the task. It records the
publishing worker's guidance, not what a later worker knows or has read.

Keep the task short. Replace outdated progress text with the current state.

If another worker needs a branch or a revision, record it in `State`. A revision identifies a saved state in Git.

For code review, include the base revision and the proposed revision. The base revision identifies the starting point of the change.

Record changes that exist only in local files.

### States

See [`wiki/schemas/task.schema.md`](schemas/task.schema.md) for the allowed
`status` values, their meanings, and the `Next` section rule.

```mermaid
stateDiagram-v2
    [*] --> todo: Create planned task
    [*] --> in_progress: Record work in progress
    [*] --> review: Submit existing result for review
    [*] --> done: Record approved completed work
    todo --> in_progress: Start work
    in_progress --> todo: Discard all work
    in_progress --> review: Submit result
    review --> todo: Discard all work
    review --> in_progress: Request more work
    review --> done: Approve completion
    done --> in_progress: Approve reopening
```

The following table is authoritative for changes to an existing task's status.
The diagram is a visual summary. Task creation follows its separate table.
Keeping the same status is not a transition. An unlisted status transition is
invalid. A change category or approval cannot grant an unlisted transition.

| From | To | Condition | Classification |
|---|---|---|---|
| `todo` | `in_progress` | Start work | Routine |
| `in_progress` | `todo` | All work was discarded; explain why in `State` | Routine |
| `in_progress` | `review` | Make the result and evidence available for review | Routine |
| `review` | `todo` | All work was discarded; explain why in `State` | Routine |
| `review` | `in_progress` | Review requires more work | Routine |
| `review` | `done` | Goal and quality conditions are met; completion approval is required | Approval-sensitive |
| `done` | `in_progress` | Original goal is unmet; reopening approval is required | Approval-sensitive |

Discarded work can return directly from `review` to `todo`. It does not need an
intermediate `in_progress` update. Initial creation in `done` records previously
approved completed work. It does not permit an existing task to skip `review`.

Apply these rules:

- Before you request review, make the result and the evidence available.
- If the review requires more work, return the task to `in_progress`.
- If the review or a required approval is not complete, keep the task in `review`.
- If a task is blocked, keep its current status.
- Keep unstarted work in `todo`. Return started work to `todo` only when all
  work was discarded, and explain why in `State`. Paused or blocked work with
  retained progress remains `in_progress`.
- If the original goal is not met, the team can reopen the task.
- If requirements change, apply the intended-outcome boundary in [Task Selection and Scope](#task-selection-and-scope).

A change of agents does not change the task status.

To request completion, propose `status: done` through the task-only path in
[Task Publication](#task-publication). Summarize the result in `State`. Set `Next`
to `None`. Publish only after the required approval. The approved publication
records completion; a proposal alone does not.

Obey the `Next` rule in [`wiki/schemas/task.schema.md`](schemas/task.schema.md).
The task-change validator treats any other status and `Next` combination as
invalid.

When you reopen a task, set `Next` to the next action.

If approval evidence exists outside the task, link to it from `References`.

The status records completion. The approval process of the project defines who can set it.

Keep completed task files at their stable paths. A project checkpoint can
shorten their supporting detail. Retain the required format, unchanged goal,
final status, outcome, limitations, and approval evidence. Link to the full
historical record. Apply the existing change categories and task publication
rules. A checkpoint does not complete, cancel, or reopen a task.

Cancellation applies only to unfinished tasks in `todo`, `in_progress`, or
`review`. It removes the task file through an approved change. Record the reason
in that change. In the same change, remove the ID from other tasks' `blocked_by`
fields and correct affected progress text. A cancellation change can touch
several task files. Git keeps the history. Deleting a `done` task through
cancellation is invalid under completed-task retention. Approval of cancellation
does not override that retention rule.

The state diagram shows retained tasks. Cancellation is a file removal, not a stored status.

### Optional Fields

See [`wiki/schemas/task.schema.md`](schemas/task.schema.md) for the optional
`owner` and `blocked_by` fields. Describe external blockers in `State`. The
board shows these current blockers, not a permanent dependency history.

When a task becomes `done`, remove its ID from all dependents' `blocked_by` fields
in the same task-only change. Correct affected `State` and `Next` text. Completion
does not complete its dependents or otherwise change their status automatically.
If an approved reopening creates a current blocker, add it to affected dependents
in that reopening change. Do not restore every historical dependency automatically.

Validate dependencies against the complete proposed task state. Reject newly
introduced missing or completed blockers, self-dependencies, and dependency
cycles. Also reject changes that extend an existing cycle. When adoption reveals
an existing anomaly, report it and arrange a scoped repair. An unchanged legacy
anomaly does not invalidate unrelated publication or historical acceptance.
New completion and cancellation changes must still remove their blocker IDs.

### Task IDs

Define an ID allocation method in `wiki/engineering.md`.

If the project uses sequential IDs, assign them through one shared process. Parallel workers must not choose the next number independently.

A generated unique ID is another option.

### Task Creation

Use these creation rules:

| Initial status | Condition | Classification |
|---|---|---|
| `todo` | Work has not started | Routine |
| `in_progress` | Work has started and more preparation is necessary | Routine |
| `review` | The result and the evidence are ready for review | Routine |
| `done` | The goal and the quality conditions are met, and the required approvals are complete | Approval-sensitive |

The creation of a task in `review` does not approve its result.

The title labels the task. The `Goal` section defines its scope and its success criteria.

Apply the classifications in the task creation table. Project policy can require additional approval.

A task can record planned, ongoing, or completed work. Its creation does not approve restricted actions. It does not create a new project policy.

### Record Work After It Starts

If you create a task after the work started, record these items:

- The intended result and the success criteria in `Goal`
- The completed work and the check results in `State`
- The reason for the late record in `State`
- Links to supporting evidence in `References`
- The remaining action in `Next`

Select the initial status with the task creation rules.

A late task record does not replace an approval that was required before an action.

### Task Publication

A publication can contain implementation, tests, documents, and routine task
updates. A combined publication permits only task changes classified as routine
by the creation, transition, and change-category tables. This includes
`in_progress → review`. Keep task edits in their own commit, including inside
a combined pull request. A task-only publication contains only task records.

Completion, initial creation in `done`, cancellation, reopening, and changes to
a goal or success criteria require task-only publication and the existing
approval. Merging code does not complete a task. Combined publication reduces
extra progress publications; completion still has a separate publication.

Other workers use task state from the accepted baseline. Publish start or claim,
owner, blocker, and handoff changes there promptly. If implementation will not
merge soon, use task-only publication. Do not hide coordination state in a
long-lived implementation branch. Use [Continue Work](#continue-work) for other
update points. Routine updates do not require renewed user permission.

If a combined change is reverted, check that the task remains accurate and
valid. Do not publish a revert that creates an invalid task transition. Use a
task-only correction when needed; reopening still needs approval.

Apply the [audit before each push](#audit-before-each-push) to both publication
paths. Use automated routine publication where project controls permit it.
Otherwise, define a review response target in `wiki/engineering.md`.

Where project controls permit, automate task-only completion publication after
authorized acceptance. The automation must preserve the required approval
evidence, trusted validation, and separate task-only publication. A code merge
alone must not trigger completion.

#### Required Task-Change Validation

Read [Required Task-Change
Validation](aad/publication.md#required-task-change-validation) before you do
this work. Every proposed merge that changes a path under `wiki/tasks/` or an
accepted requirement file must pass the trusted checks and a semantic review. A
candidate cannot use its own rule or schema changes to pass.

#### Change Categories

| Category | Changes | Publication |
|---|---|---|
| As defined in [Task Creation](#task-creation) | Create a task | Obey the task creation rules |
| Routine | Update `title`, `owner`, `blocked_by`, or `aad_version` | After validation |
| Routine | Update `State`, `Next`, or `References` within the existing goal and success criteria | After validation |
| As defined in [States](#states) | Change an existing task status | Apply the authoritative transition table, required approvals, and validation |
| Approval-sensitive | Change an existing task's goal or success criteria, including changes expressed through another field | After authorized review and validation |
| Approval-sensitive | Cancel an unfinished task | After authorized review and validation |
| Unclassified | A change outside these categories | Block until correction or review |
| Invalid | Malformed records or invalid transitions | Block until correction |

For a transition to `done`, the authorized review approves completion. Merge the task update after that approval.

Record the validator, the merge automation, the permissions, and the stale-approval configuration in `wiki/engineering.md` and in the CI configuration.

#### Concurrent Updates

Read [Concurrent Updates](aad/publication.md#concurrent-updates) before you do
this work. If the shared task changed after you prepared an update, keep the
changes of other workers and validate again.

#### Publication Method

Read [Publication Method](aad/publication.md#publication-method) before you do
this work. `wiki/engineering.md` documents how the project retrieves and
publishes task files.

### Task Board

Read [Task Board](aad/publication.md#task-board) before you do this work. A
board shows the task files on the accepted baseline.

## 6. Development Activities

The task goal defines the required result. The `Next` section identifies the next activity.

If tracked activities have separate goals, create separate tasks. Otherwise,
keep them in the same task. Standalone exploration follows the
[task selection rules](#task-selection-and-scope). Activity steps that require a
task apply only to tracked work. Taskless startup, conflict reporting, review,
and finish follow [Taskless Exploration](#taskless-exploration).

### Discovery

Read [Discovery](aad/activities.md#discovery) before you do this work. Discovery
finds problems and defines useful outcomes.

### Exploration

Read [Exploration](aad/activities.md#exploration) before you do this work.
Accepted findings do not approve the adoption of a dependency, a tool, or a
design.

### Implementation

Implementation changes the system to meet the task goal.

1. Read the relevant requirements, decisions, code, and tests.
2. If an approved skill fits the task, use it.
3. If necessary, create a private detailed plan.
4. Before you write code for a change that introduces or alters module
   boundaries, public interfaces, or a significant design choice, record the
   proposed boundaries and interfaces, or create an ADR with the status
   `proposed`, and get the required review or approval. Scale the detail to the
   risk of the change. Local changes within existing boundaries do not require
   a design proposal. Engineering guidance defines the project threshold for
   this check.
5. Make the change within the agreed scope.
6. Do the required tests and the code analysis.
7. Update the affected documents.
8. Prepare implementation commits and any separate routine task commits.
   Follow [Task Publication](#task-publication) and the update points in
   [Continue Work](#continue-work).
9. Complete the [audit before each push](#audit-before-each-push), then publish
   through the documented method. For local-only work, apply the same audit
   before recording the commits on the accepted local branch.

A commit records changes in Git. A push sends commits to a remote repository.

Before you request review, make the proposed revision available to the next worker.
Use the [acceptance handoff](#acceptance-before-unrelated-implementation) to state
the decision needed and the pending-review count.

Record test results, omitted checks, known limits, and unresolved questions
with the change or in an evidence record. Keep a short summary and a reference
in the task. Do not duplicate the detailed evidence.

### Audit Before Each Push

Before each push, audit the changes being published and the guidance affected
by them. Fetch the latest shared default branch, or read the declared local
baseline, and identify the destination, the last published revision of the
branch, and the proposed revision. For a new branch, use its comparison with
that baseline. A changed
baseline or result requires rechecking the affected conclusions.

Match the work to its authorized scope and relevant task goals. For each
changed behavior, inspect its entry instructions, README, documentation,
examples, configuration descriptions, and code comments. Follow references
beyond the changed files when they describe that behavior. Record why a
category does not apply instead of modifying unrelated files.

Correct or remove obsolete instructions, contradictory claims, resolved TODOs,
and comments that no longer explain the code. Preserve dated evidence and
decision history. Mark historical or superseded material clearly and link to
current guidance when readers could otherwise mistake it for instructions.
Do not delete useful history merely because the implementation has changed.

A [project checkpoint](#project-checkpoint) can remove eligible historical files
from the live tree. Apply that activity before removal. The checkpoint record
preserves their meaning and recovery references. Review summaries against their
sources. Passing link checks alone does not establish faithful preservation.

Run the project's documented checks and record commands, revisions, results,
omitted checks, and unresolved findings in an evidence record. Keep task
updates concise and limited to their goals. Checks must be reproducible from
the repository and its declared prerequisites; unexplained counts are not
sufficient evidence.

Before proposing `done`, also review the whole task result against its goal
and success criteria. Check all guidance affected by that result, even if it
changed in an earlier push. Resolve contradictory or stale guidance that
affects correct use of the delivered work before requesting completion.
Record unrelated findings separately; do not expand the current task silently.

Use the existing review and publication process. The audit does not add a new
approval role, require a user prompt for each push, or replace approval for
goal changes or completion. In-progress work can be pushed for review with
explicit findings; do not claim a clean audit or completion while relevant
findings remain. Obey the limits in [Task Publication](#task-publication).

### Check Selection by Changed Paths

Read [Check Selection by Changed
Paths](aad/publication.md#check-selection-by-changed-paths) before you do this
work. A project can omit checks that the changed files cannot affect. If in
doubt, do all checks.

### Review

Read [Review](aad/activities.md#review) before you do this work. A review
recommendation is not completion approval.

### Delivery

Read [Delivery](aad/activities.md#delivery) before you do this work. Make sure
that the required approvals are complete before a release.

### Operation and Improvement

Read [Operation and Improvement](aad/activities.md#operation-and-improvement)
before you do this work. Record findings that need tracked follow-up as tasks.

### Project Checkpoint

Read [Project Checkpoint](aad/checkpoint.md#project-checkpoint) before you do
this work. A checkpoint does not authorize a history rewrite, a force-push, the
deletion of branches or tags, or the completion of unfinished tasks. Remove no
file before its content is proven recoverable.

#### Checkpoint Publication Example

Read [Checkpoint Publication
Example](aad/checkpoint.md#checkpoint-publication-example) before you do this
work. Each merge of a checkpoint must remain valid on its own.

### Completion

A task is complete when its goal, its quality conditions, and its required approvals are met.

Before proposing completion, apply the whole-task check in
[Audit Before Each Push](#audit-before-each-push).

Production deployment is required only when the task or the project policy includes it.

| Task | Completion means |
|---|---|
| Explore a library | The evidence and the recommendation are accepted |
| Implement a feature | The implementation and the required checks are accepted |
| Release a feature | The release passes its post-release checks |
| Assess an outcome | The evidence answers the outcome question |

### Continue Work

A task tracks an outcome, not each attempt. Publish a concise update when work
starts or its owner changes, a blocker or material change of direction occurs,
work is handed off, the result is ready for review, or completion is approved.
Follow [Task Publication](#task-publication) for prompt coordination updates.

Do not require a task publication after every commit, test run, or experiment.
Keep test results and other evidence with the change or in an evidence record.
The task gives a short summary and a reference. Keep its current goal and success
criteria unless their change is approved.

A standalone exploration does not require an unrelated task update. Apply the
[taskless exploration rule](#taskless-exploration) at finish: use an exploration
record when required, otherwise the conversational answer. Do not turn a
recommendation into committed follow-up work.

For parallel work, assign ownership. Use separate branches or worktrees.

A worktree is a separate checkout of a repository. Coordinate edits to shared files.

## 7. Skills and Live Tools

A skill supplies reusable instructions and tools for an activity.

Search before you create a skill.

1. Read the approved project list.
2. If none fits, search [skills.sh](https://skills.sh/) or the repository of the publisher.
3. Read the instructions, the scripts, and the requirements.
4. Assess compatibility with the project.
5. Review the license, the access needs, and the external connections.
6. Get approval for a limited trial.
7. Do a test with restricted access.
8. Get approval before shared adoption.

Popularity is not approval. Resolve conflicts with project rules before use.

Record approved skills in `wiki/engineering.md`:

| Field | Content |
|---|---|
| Name | Skill name |
| Source | Repository link |
| Revision | Reviewed version or commit |
| Use | Supported activities |
| Setup | Loading instructions |

If installation tools already record these details, link to those records.

Use the reviewed revision. Do a test of each update before approval.

If an existing skill needs project details, add a short local guide. Link to the accepted project rules.

Create a custom skill only when a repeated need has no suitable existing solution.

Use authorized live tools for current external information.

Document their purpose, setup, and access limits in `wiki/engineering.md`. Enforce access limits through permissions.

## 8. Guide Version and Document Changes

Read [Guide Version and Document
Changes](aad/adoption.md#8-guide-version-and-document-changes) before you do
this work. In an adopting repository, do not modify `wiki/aad.md`, `wiki/aad/`,
or `wiki/schemas/` locally. Record project rules in `wiki/engineering.md`.

### Historical Migration: AAD 2.0

Read [Historical Migration: AAD
2.0](aad/adoption.md#historical-migration-aad-20) before you do this work. This
applies only to a process older than AAD 2.0.

### Read Current Guidance

The agent starts with the `AGENTS.md` in its checkout. Retrieve the copy from the accepted baseline during startup.

If the copies differ, obey the accepted guidance for project rules. Apply the relevant local instructions within that guidance.

At work start or resume:

1. Read the `AGENTS.md` in the current checkout.
2. Fetch the shared default branch, or read it through an approved repository
   tool. For a local-only project, read its declared baseline and report the
   absence of shared state.
3. Read `AGENTS.md` from the accepted baseline and identify the guide revision.
4. Establish which guide revision this worker previously read. If that knowledge
   is absent or uncertain, read the full current core regardless of any task's
   `aad_version`. Otherwise, apply the version rules below to that known revision.
5. Inspect shared tasks in `review` and apply
   [Acceptance Before Unrelated Implementation](#acceptance-before-unrelated-implementation).
   Select a task under the scope rules when the work has a tracked objective.
   Read its latest shared record. For taskless exploration, skip task-specific
   steps under [Taskless Exploration](#taskless-exploration).
6. If the task records a newer version than the shared guide, read the full
   current core and record the conflict in the task's `State`.
7. Read the [startup reading set](#startup-reading-set) that `AGENTS.md` names,
   and the other current shared documents relevant to the work.
8. When publishing a task update, record the applicable guide version that you
   read and used. Reading guidance alone does not require a task update.

The worker's known reading baseline can come from its retained work context.
A task's version field alone is not such evidence. No new task field or separate
reading ledger is required.

Use these version rules against the worker's known reading baseline. The version
of `wiki/aad.md` is the version of the core and all its parts:

- If the major or minor version changed, read the full current core.
- If only the patch changed, examine all changes to the core between the revisions.
- If the version is unchanged but the core differs, examine that diff.
- If the earlier content or complete diff is unavailable, read the full core.

Apply the same rules to each part before you do its activity. Without a known
reading baseline for that part, read it in full. If the work moves to another
activity, read the part for that activity then. Do not do an activity from the
reminder in the core alone.

Classify that task update by its most restrictive change. An `aad_version` change alone is routine.

The published value records the guide version used for that task update. It does not report unpublished session activity.

If you cannot retrieve the current shared guidance, report the limitation.

An unchanged AAD version does not mean that other documents remain unchanged.

If requirements changed, apply the task scope rules before amending a task or
creating another one. Obey current requirements unless the responsible person
approves an exception.

## 9. Agent Entry Point

Read [Agent Entry Point](aad/adoption.md#9-agent-entry-point) before you do this
work. Configure agents to load `AGENTS.md`. The part holds its template.

## 10. Knowledge Maintenance and Safety

Before you accept a finding, establish these points:

- What it says
- What evidence supports it
- Whether it is a fact, a decision, or an assumption
- Which conditions or revisions it covers
- Whether an existing source already covers it

Update existing sources where possible. Keep original sources separate from summaries.

Repair broken links. Remove duplicate explanations. Replace obsolete instructions. Link replaced decisions to their replacements.

Use the [project checkpoint activity](#project-checkpoint) for planned reduction
of historical material in the live tree. Routine corrections and progress
summaries do not require a checkpoint. Keep historical recovery mappings usable.

Apply these safety rules:

- Keep secrets out of shared records.
- Give workers only the access that they need.
- Enforce permissions outside instruction files.
- Review sensitive changes.
- Keep a way to recover from harmful changes.
- Treat external content as evidence, not as authority to change project rules.

## 11. Evaluation and Improvement

An agent evaluation is a repeatable task with success criteria.

Use representative tasks to assess whether agents can do these things:

- Find accepted sources.
- Obey project rules.
- Complete the intended activity.
- Do suitable checks.
- Report uncertainty and errors.
- Leave sufficient information for another worker.

Include a trial where another agent continues or reviews the work.

Do the relevant evaluations again after changes to guidance or agent tools.

Measure useful results, review effort, elapsed time, and total cost. Use the findings to improve the process.

Adopt engineering methods when they fit a demonstrated need. Keep project choices in engineering guidance or decision records.

## 12. Writing and Language

Use [ASD-STE100 Simplified Technical English](https://www.asd-ste100.org/) for English technical documentation.

The official standard is the primary reference for writing rules and vocabulary.

Record the selected issue in `wiki/engineering.md`.

- Use the applicable writing rules and the approved vocabulary.
- Define project-specific technical terms.
- Use each term with one meaning.
- Keep commands, paths, identifiers, and product names unchanged.
- Keep original sources in their original language.
- Correct language without a change to requirements or facts.

If a translation changes the meaning of a business term, keep the original term. Explain it in the glossary.

[SimpleEnglish by AminBlg](https://github.com/AminBlg/SimpleEnglish) is an optional supporting repository and skill.

If the team adopts it, obey the skill approval process. Record the reviewed revision.

If tool guidance conflicts with ASD-STE100, obey the official standard.

Tool output alone is not proof of compliance.

## 13. Adoption

Read [Adoption](aad/adoption.md#13-adoption) before you do this work. Start with
one small task. The part holds the steps and the outline of
`wiki/engineering.md`.

### Adoption Decision Cases

Read [Adoption Decision Cases](aad/adoption.md#adoption-decision-cases) before
you do this work. The cases define expected results. They do not claim that a
validator exists or passes.

## Latest Change

2.6.0

- Split the guide into a core, `wiki/aad.md`, that each worker reads in full, and
  five parts in `wiki/aad/`, each read in full before its activity: requirements,
  publication, activities, checkpoint, and adoption.
- Replace full-guide reading with the reading of the core and the needed parts.
  Add the part to read to the Working Reference.
- Keep each moved heading in the core, with a reminder and a link, so that
  existing links remain valid.

No record format, lifecycle, approval authority, or publication rule changed, and
no record needs migration. On adoption, install `wiki/aad/`, and extend the sync,
the edit protection, and the pinned checksums to it.
