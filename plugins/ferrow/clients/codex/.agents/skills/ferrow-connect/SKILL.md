---
name: ferrow-connect
description: Connect a repository to a Ferrow agent using browser approval, optionally naming a workspace.
---

Run from the target repository. Use `F="$HOME/.agents/skills/ferrow/scripts/clients/codex/ferrow"` in each shell invocation.
Run `"$F" local` first. If the requested slug conflicts with ferrow.toml or FERROW_WORKSPACE, explain the override before connecting. Never silently switch workspaces.
Run `"$F" connect` with the optional slug as a single quoted argument. While it polls, immediately show the verification URL and user code to the user. Let them approve in the browser. Keep the same process alive until completion or expiry.
Check `"$F" local` again and report the resolved workspace, agent and binding source. Distinguish a saved token from a binding. Never show credentials or edit ferrow.toml without a request.
