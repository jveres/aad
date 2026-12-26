# AAD: Accepted Requirements

A part of [the AAD guide](../aad.md), which holds its version. Read this part in
full before you change, propose, or audit accepted behavior or quality
requirements.

## Behavior Requirements

Keep accepted behavior and quality requirements in `wiki/requirements.md`.
Use `wiki/requirements/` for detail when needed. Reuse equivalent locations
already used by the project. Link them from the wiki index. Architecture
explains the parts that meet these requirements. Engineering explains how to
build, test, and check them. Other guides link to requirements rather than copy
them. Automated tests belong in the project's existing test locations.

Apply these rules:

1. Describe a result that a user or another system can observe. Include failure
   and recovery where they matter.
2. Give each time or resource limit a number and its conditions.
3. Adding, removing, or changing an accepted behavior or quality obligation
   requires the same approval as changing a task goal. Wording corrections that
   preserve meaning do not require that approval. Code must not change accepted
   requirements to match its behavior without the required approval.
4. Put proposed behavior in a clearly marked proposal section of the task, the
   change description, or `wiki/proposals/`. A proposal records an option; it
   does not change accepted requirements, goals, success criteria, or authorized
   implementation scope. A proposal within the task's existing goal may be a
   routine task update. Record a separate intended outcome outside that task
   under the task selection rules.
5. For an approved behavior change, update the requirement and its tests in the
   same change. Record manual checks and known gaps where automation is absent.
6. Give every new or revised behavior and quality contract a stable, unique
   ID, whether checked automatically or manually. Define context-specific
   prefixes in the requirements index, such as `UX` for interaction, `UI` for
   presentation, and `DUR` for durability. Allocate IDs through the project's
   shared allocation method. Preserve existing IDs, including older prefixes,
   and never reuse retired IDs. A heading can group contracts without its own
   ID; each requirement statement must belong to an identified contract.
7. Record reusable findings in their accepted source: observable behavior in
   requirements, development procedures in engineering guidance, and reasons
   for significant choices in decision records. Apply the existing approval
   rules before changing accepted sources. Link supporting evidence rather
   than duplicating it.
8. During an audit, compare requirements with code, tests, and other accepted
   sources. Resolve findings within the authorized scope and record evidence
   and remaining gaps. Current implementation is evidence of observed behavior,
   not automatic authority for intended behavior. Correct requirements to match
   it only with the approval required by rule 3; otherwise retain the conflict
   for a decision. An audit is not complete while its promised resolutions
   remain open.
9. Automate checks for ID presence, uniqueness, declared prefixes, nonempty
   contracts, and valid references in the project's existing check command.
   Record enforcement gaps. Structural checks do not prove semantic coverage,
   consistency, or test completeness.

Apply the ID and validation obligations to new and revised requirements after
adoption. Existing accepted records remain valid. Adding IDs to all existing
records requires a separately scoped audit; do not silently renumber historical IDs.

The approval required for an accepted behavior change does not by itself make
the publication task-only. Requirements and their implementation and tests may
share a publication after the required approval. If that publication also
changes a task's goal or success criteria, publish the task change separately
under the task-only rules.

IDs are required as specified above. The following presentation format is
recommended, not required:

- Write a short description, then the rules as bullets: one testable statement
  per bullet.
- Add examples as bullets: **When** an event occurs, **then** a result follows.
  Start with **Given** only when the starting state is not obvious.
- Cite the ID in test names or comments. Keep test-file links out of the
  requirement so that the mapping has one source.
- Record manual checks and known gaps as **Limits** bullets. A test that cites
  an ID does not prove that it covers every example.
- Prefer headings and bullets to tables, so that each rule is easy to edit.

AAD does not require Gherkin, a new test framework, or generated tests. This
example uses a neutral domain; it is not a requirement for the adopting project:

```markdown
## AUTH-007 Password reset link

A password reset link lets a user set a new password for a limited time.

- A reset link expires 60 minutes after it is issued.
- A successful password reset uses the link.
- Opening the form does not use the link.

Examples:
- **When** the user opens an unused link 59 minutes after it was issued, **then** the site shows the new-password form.
- **Given** the user opened the form but did not submit it, **when** they open the link again within 60 minutes, **then** the site shows the form again.
- **When** the user opens the link 60 minutes after it was issued, **then** the site shows "Link expired" and offers a new link.
- **When** the user opens a link that they already used, **then** the site shows "Link expired".

Limits:
- Tests do not use the real mail provider.
```
