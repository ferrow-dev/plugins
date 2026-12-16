---
name: ferrow-logout
description: Revoke a saved Ferrow agent token on this machine for a specific workspace.
---

Run from the target repository. Use `F="$HOME/.agents/skills/ferrow/scripts/clients/codex/ferrow"` in each shell invocation.
Check `"$F" local`. Require an explicit logout request and an unambiguous workspace. Explain that other clients sharing the token lose access too. Run `"$F" logout 'SLUG'` with the chosen slug and report the outcome. Leave user OAuth and other agents alone.
