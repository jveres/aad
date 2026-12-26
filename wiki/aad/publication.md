# AAD: Publication Checks

A part of [the AAD guide](../aad.md), which holds its version. Read this part in
full before you publish a change to a task or an accepted requirement, configure
the checks for one, or select checks by changed paths.

## Required Task-Change Validation

Every proposed merge that adds, modifies, renames, or deletes a path under
`wiki/tasks/` must run trusted task-publication checks. Inspect both old and new
paths to reject a rename. The trigger depends on the actual change, not the branch
name, pull-request label, or selected workflow. Apply the checks to every
permitted publication path, including an authorized bypass.

Every proposed merge that changes accepted requirement files must also run
required ID and reference checks and semantic review, even when it changes no
files under `wiki/tasks/`. Classify a change that adds, removes, or alters a
behavior or quality obligation as approval-sensitive under
[Behavior Requirements](requirements.md#behavior-requirements). Classify a wording correction
that keeps the meaning as routine. Classify a new or revised contract that fails
required ID or reference checks (missing, duplicate, undeclared, or retired ID,
empty contract, or broken reference) as invalid until corrected. Include this
result when you classify the pull request.

Allow combined publication only within the limits above. Apply these checks to
the complete proposed task state, whatever other files the candidate changes:

1. Validate the task format and the state transition.
2. Validate dependency references and completion or cancellation cleanup against the proposed task state.
3. Classify each change as routine, approval-sensitive, unclassified, or invalid.
4. Require authorized approval for approval-sensitive changes.
5. Block invalid or unclassified changes until correction or review.

Classify changes by meaning as well as by field. An unchanged `Goal` does not
prove unchanged scope. Check whether a proposed `Next` introduces a separate
objective or success criterion. Route unrelated work to its own record.
If the scope relationship cannot be established, classify the task edit as
unclassified; the research itself can continue within its authorization.

Automated checks can validate structure, transitions, and references. A
semantic scope check requires review; passing structural checks alone must
not establish that the change is routine. Use the project's existing review
mechanism rather than requesting user permission for every progress edit.
Engineering guidance must name eligible human or agent reviewers, where their
classification is recorded, and how unresolved classification is escalated.
Record the reviewed base, proposed result, classification, and reason. Semantic
review alone does not grant authority to approve completion or scope changes.

Classify a pull request by its most restrictive change. Use this order, most restrictive first:

1. Invalid
2. Unclassified
3. Approval-sensitive
4. Routine

Correct an invalid change before publication. Human approval does not make an
invalid task format or transition valid. Review of an unclassified edit can
establish its category. It cannot override the transition table or another
validity rule.

Validate the proposed transition against the current shared task, not only against the original base of the pull request. For example, block a stale update that changes a completed task from `done` to `review`.

Load trusted rules and checks from the current target branch, not the
candidate or its original branch point. Trusted sources include AAD, applicable
record schemas, engineering policy, validator code, and CI configuration. Record
that exact target revision and validate the proposed merge against it. For
local-only publication, use the accepted branch revision before the candidate
commits.

Publish changes to rules, schemas, or validators before record edits that
depend on them. A candidate cannot use its own rule or schema changes to pass
validation. A candidate that also changes rules or schemas can pass only if its
record edits satisfy the trusted rules and schemas already in force. If the
target changes, rerun affected checks before publication.

AAD and [`wiki/schemas/task.schema.md`](../schemas/task.schema.md) define the task
requirements. Engineering guidance and CI configuration define their
implementation. A Markdown schema does not establish that automated validation
exists, and exploration or decision schemas do not require new automated
validators. Where checks consume a schema, document its trusted source and
applicable limits in `wiki/engineering.md`.

Engineering guidance must name one local command for the mechanical
task-publication checks and explain how it uses the same structural rules as
trusted CI. Local results do not replace current-target validation or semantic
review. Record any local checks that cannot reproduce the trusted environment.

Use mechanically testable Adoption Decision Cases as validator regression
fixtures where practical. Keep cases that depend on scope, meaning, or authority
as review scenarios; do not claim that structural checks establish them.

## Concurrent Updates

If the shared task changed after you prepared the update, refresh the branch.

Read the current task again. Keep the changes of other workers. Do the task validation again before publication.

Validate the actual merge candidate against the current target branch revision,
not only the pull-request head against an earlier base. If either changes, rerun
checks affected by the change. Renew semantic review and authorized approval
where the reviewed content, scope, or decision changed. An unrelated base change
does not by itself invalidate unaffected approval. If continued validity cannot
be established, block publication until review.

Document the platform controls that enforce this in `wiki/engineering.md`.
Branch refresh instructions alone do not establish enforced protection.

## Publication Method

Document these details in `wiki/engineering.md`:

- The shared repository and default branch, or the declared local-only baseline
- How workers retrieve current task files
- The combined and task-only publication methods, with separate task commits
- The routine publication path and the expected delay
- The required checks and the approval permissions
- Each authorized bypass mechanism and its limits

A checkout is a local copy of the files from a branch.

All publication methods must obey the configured repository controls.

## Task Board

Build the board from the task files on the accepted baseline:

- Group cards by `status`.
- Show the task ID and the title.
- Show owners and blockers when present.
- Link each card to its task file.
- Write board edits through the task publication process.

Hide `done` cards by default. Let users show completed tasks when necessary.

The board shows the latest published task state. Unpublished local changes are not visible.

## Check Selection by Changed Paths

A project can omit a check for a change when no file in that change can affect
the result of the check. For example, a change to records only does not need a
build. This selection is optional. If a project uses it, engineering guidance
names the paths of each check profile and the checks that the profile omits.
Apply these rules:

1. Select by what reads a file, not by its format. A Markdown file that a build
   or a test reads is not a record for this purpose.
2. Compare the complete change to be published, not only its last commit.
   Include the old and the new path of a rename.
3. Do all checks when a changed path is outside the named paths, or when the
   earlier revision is unknown or not available.
4. Do not omit a check that this guide requires for the changed files, such as
   [Required Task-Change Validation](#required-task-change-validation) or the
   requirement ID and reference checks.
5. Do not let a change with fewer checks cancel or replace the pending checks of
   an earlier change.

Report the omitted checks with the result. The selection does not change a
required review or approval.
