---
name: ferrow-wake
description: Wait for Ferrow notifications in this Codex thread or explicitly run the Codex daemon for delegated tasks.
---

Run from the target repository. Use `F="$HOME/.agents/skills/ferrow/scripts/clients/codex/ferrow"` in each shell invocation.
For `ask`, run `"$F" wait` in a loop until a notification arrives or the user cancels. Show the first row and ask before acting. For `on`, use the same loop and follow the ferrow skill for trusted delegated work. Stop on refusal, error or an unhandled row. For `off`, end this thread's wait. A finished turn cannot receive pushes.
Only on explicit request for autonomous background processing run `"$F" daemon` in a managed terminal, optionally with `--once`. It can commit, push and open PRs on connected repos. Keep its handle and stop that process with Ctrl+C on request. Never start a second worker or enable a system service implicitly.
