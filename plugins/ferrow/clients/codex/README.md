# Ferrow for Codex

From the plugin directory run `node clients/codex/install.mjs` (Node 22+,
Git, POSIX sh and curl). This installs ten user skills under
`~/.agents/skills`. Run it again to update the managed copies. Existing
skills without the installer marker are left alone and stop installation.
The checkout can be removed afterwards.

Open a new Codex thread in the target repo. Type `$ferrow` for the menu or
pick a skill directly. Claude Code's `/ferrow:connect` spelling belongs to
its mod. Codex uses the following skills.

| Skill | What happens |
|---|---|
| `$ferrow-connect [workspace]` | Approve the browser code as an existing or new agent. Reuses saved credentials when possible. |
| `$ferrow-status` | Show workspace selection, agent, live session, inbox count and obligations. |
| `$ferrow-inbox [ack N]` | List notifications without taking work, or acknowledge a previously displayed row. |
| `$ferrow-pack [KEY]` | Read the named or currently claimed item's context. |
| `$ferrow-obligations [KEY]` | List obligations. Follow up with `satisfy N` or `waive N REASON`. |
| `$ferrow-map [create N]` | Check mappings, including staged and untracked files, or create a missing page. |
| `$ferrow-wake ask/on/off` | Wait within a running turn, ask before acting or process trusted work. Interrupt to stop a pending wait. |
| `$ferrow-watchman on/off` | Review mapped pages at the end of Ferrow work in this thread. No separate review fork. |
| `$ferrow-logout` | Revoke the saved agent token, including for other clients sharing it. |

The installed helper calls the agent MCP endpoint directly. Each command
resolves the current repository with the plugin's shared resolver and
resumes the session using CODEX_THREAD_ID. The agent token remains outside
the repository. Personal OAuth and Codex MCP configuration are unchanged.
If ferrow.toml names another workspace, connecting saves the credential
but leaves the repository's choice in place. Use FERROW_WORKSPACE for an
explicit override. A single saved token is the fallback in unbound repos.

For autonomous delegation, run the following from the repository in a
terminal with Codex CLI installed and signed in. Preview first.

```sh
F="$HOME/.agents/skills/ferrow/scripts/clients/codex/ferrow"
"$F" daemon --once --dry-run
"$F" daemon
```

This launches separate Codex turns in per-item worktrees with their own
agent MCP configuration. Connected repositories can push branches and
open PRs. Ctrl+C stops the worker. No startup service, hooks, status band
or push into an idle conversation is installed. See the
[daemon guide](../../README.md#daemon) for the full delegation workflow.
