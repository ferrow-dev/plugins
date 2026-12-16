---
name: ferrow-obligations
description: List Ferrow obligations or explicitly satisfy or waive a numbered obligation.
---

Run from the target repository. Use `F="$HOME/.agents/skills/ferrow/scripts/clients/codex/ferrow"` in each shell invocation.
Run `"$F" obligations` with an optional item key. Number open and proposed rows from 1. For `satisfy N` or `waive N REASON`, match the previously displayed ID against a fresh list for the same scope. Never guess a number or substitute a different row.
Once completed, use `"$F" call obligation_satisfy '{"obligation_id":"ID"}'`. For a waiver require the user's reason of at least ten characters and use `"$F" call obligation_waive '{"obligation_id":"ID","reason":"..."}'`. Encode JSON safely. Report refusals without retrying through another tool.
