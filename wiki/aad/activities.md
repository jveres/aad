# AAD: Activities

A part of [the AAD guide](../aad.md), which holds its version. Read this part in
full before you do discovery, exploration, review, delivery, or operation.

## Discovery

Discovery identifies a problem, the people affected, and an outcome worth the effort.

1. Identify the users or other people affected.
2. Collect evidence about the problem.
3. Identify the business constraints.
4. State the intended outcome.
5. Define how the team will assess that outcome.
6. Record open questions and assumptions.

Use customer feedback, support requests, observed behavior, and business evidence.

Record the relevant quality requirements. These can include performance, reliability, security, accessibility, privacy, and recovery.

Keep shared requirements in `wiki/requirements.md` or its established
equivalent. Follow [Behavior Requirements](requirements.md#behavior-requirements) and link to
them from the task.

## Exploration

Exploration assesses possible approaches before the team selects one.

1. Define the question and the comparison criteria.
2. Limit the time, the options, or the experiment scope.
3. Find suitable options.
4. Read current primary sources, for example official documentation.
5. Compare the options against the criteria.
6. If evidence is missing, do a small experiment.
7. Record reusable findings and source links in an exploration record that
   follows [`wiki/schemas/exploration.schema.md`](../schemas/exploration.schema.md).
   A conversational answer with no reusable project finding needs no task or
   repository file under [Taskless Exploration](../aad.md#taskless-exploration). Update
   an existing task only under the task selection and scope rules.
8. Separate verified results from assumptions.
9. Recommend an option, or explain why none fits.

A prototype is a limited implementation that tests an idea.

Mark prototypes as experimental. Record what remains necessary before production use.

A valid result can be that no option meets the requirements.

Accepted findings do not approve adoption. Obey the approval process before you adopt a dependency, a tool, or a design.

## Review

Review assesses a result against the task goal and the project rules.

Use a different worker for review when possible. Define in `wiki/engineering.md` when same-worker review is sufficient.

1. Read the task and the current guidance.
2. Examine the result and the supporting evidence.
3. Make sure that the result meets the success criteria.
4. Select checks based on the work and its risks.
5. Do the required checks.
6. Record the findings, the results, and the remaining uncertainty.
7. Identify the reviewed result or revision.
8. Publish permitted routine task updates and the next action. Recommend
   approval-sensitive changes unless authorized to approve them. Completion
   still requires the task-only approval and publication path.

Use checks that fit the result:

| Result | Possible checks |
|---|---|
| Discovery | Problem evidence, affected users, outcome measures, and assumptions |
| Exploration | Source quality, comparison criteria, experiments, and recommendation |
| Code | Changes from the base revision, behavior, failure paths, tests, and affected documents |
| UI | Keyboard access, accessibility, usability, and user feedback |
| Data migration | Compatibility, data integrity, and recovery |
| Dependency | License, security, and compatibility |
| Release | Target environment, system health, and recovery |
| Document | Accuracy, sources, consistency, links, and language |

UI means user interface.

Record what the checks establish and what they do not establish. Automated checks that pass do not establish each quality requirement.

Examine the relevant actions outside the code change. Examples include commands, external configuration changes, and effects on data.

Treat the report of an agent as a report, not as proof.

If the result changes after the review, review the affected parts again.

## Delivery

Delivery prepares and releases an accepted result.

1. Read the approved release procedure.
2. Identify the version or the artifact to release.
3. Make sure that the required approvals are complete.
4. Define the post-release checks and the recovery steps.
5. Do the authorized release.
6. Examine the behavior in the target environment.
7. Record the release identity and the observed results.

If the post-release checks fail, obey the approved recovery procedure.

Do not assume that a return to older code reverses data changes.

## Operation and Improvement

Operational work investigates the live system and improves its behavior.

Use evidence from these sources:

- Incidents and failed releases
- Support requests
- Performance and reliability problems
- Security findings
- Unexpected costs
- Repeated manual work
- User adoption and outcome measures

Record findings as tasks when they establish tracked execution or follow-up.
Other reusable findings follow the exploration-record rules.

After review, update the related code, tests, decisions, or procedures.

If an outcome needs later observation, create a follow-up task with a measurement period.
