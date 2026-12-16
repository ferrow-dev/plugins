---
name: ferrow-status
description: Check Ferrow agent connectivity, repository workspace selection, session, inbox count and obligations.
---

Run from the target repository. Use `F="$HOME/.agents/skills/ferrow/scripts/clients/codex/ferrow"` in each shell invocation.
Run `"$F" status`. Report the workspace and its source, agent, connection, inbox count and open obligations. Identify a lease only if known in this thread. Omit session IDs. When unconfigured suggest `$ferrow-connect`. If the server fails use `"$F" local` to distinguish stored credentials from a live connection.
