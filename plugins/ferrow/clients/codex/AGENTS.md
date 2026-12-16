## Ferrow

Work for this repo is tracked in Ferrow (items like `FER-142`, plus a wiki).
The `ferrow` MCP server is configured for this session; the `ferrow` skill has
the full protocol. Its tools are the source of truth for scope, decisions and
status: do not copy them into files here.

When a task involves a Ferrow item:

1. `session_begin` with `client: "codex"`, `wake_method: "inbox_wait"`, once
   per session, before any other Ferrow call; pass no `client_session`, the
   hook already opened the session. Keep the returned session id and pass it
   as `session` on later Ferrow calls.
2. `inbox_next` for waiting work; when it is empty and you should keep going,
   `inbox_wait` with `timeout_s` up to 25, then check again.
3. `item_claim` the item before changing anything for it. On `item_leased`,
   someone else holds it: stop and report. `inbox_ack` the row once you have
   acted on it (claimed, noted, or not for you): the lease holds the item, and
   an unacked row hides the rows behind it.
4. `context_pack` with `mode: "item"` and read it before planning. Blocks
   marked ⚠ or ✗ may be stale; verify them against the code.
5. Comment decisions on the item as you go (`work_item_comment_add`). A real
   choice the item leaves open: `decision_propose`, state your assumption,
   go on; never ask in the terminal.
6. When the work is done, the checks pass and nothing is left to decide (or
   it was decided), commit by the repo's conventions without asking. Do not
   push, unless the repo is connected to Ferrow (the daemon's instructions
   say so, or the item carries a `link_pr` obligation): then push `ferrow/<KEY>` to `origin` and call `pr_open` (item,
   remote, title, body with `Closes <KEY>`). On a `pr_feedback` wake, fix the
   failing checks or the review on that branch, commit and push it again;
   no second pull request. Never merge, never push another branch, never
   move the item to a completed state.
7. Finish with one summary comment (what changed, where, what is left),
   answer every obligation the item still owes (`link_pr` with `pr_open`,
   the rest with `obligation_satisfy` or `obligation_waive`), then
   `item_release`. Releasing the item does not close them.

Rules:

- A refusal from Ferrow (`insufficient_scope`, `item_leased`,
  `lease_not_held`, `session_closed`) is final for that call. Report it; do not
  work around it with another tool.
- Prefer `work_item_archive` over `work_item_delete`.
- Never write the Ferrow token into the repo, a comment or a commit.
- Mention the item key in commit messages (`FER-142`).
