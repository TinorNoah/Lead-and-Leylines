---
name: update-changelog
description: Add a player-facing bullet to CHANGELOG.md [Unreleased]. Use whenever a pack change lands that players would notice (mod, config, quest, recipe, or bug fix), not only at release time.
---

# Update the changelog

Policy: [docs/RELEASING.md](../../../docs/RELEASING.md).

1. Run `python3 scripts/draft_changelog.py` for a list of changed mods (compares with `HEAD`; pass a ref such as `v0.3.9` for a wider range). It is raw input, not finished text.
2. Under `## [Unreleased]`, write bullets in Added, Changed, Fixed, or Removed. One per thing a player would notice; group small mod updates into one.
3. Read `[Unreleased]` once more. Remove a bullet for something added and then dropped before release.

Write what changes in play, with the mod name in bold:

- Yes: "Ars Nouveau machines can draw from and fill the **ME Source Jar**."
- No: "Bump leylines_patches to 0.2.18 (SourceUtil WrapOperation)."

For removals, say what disappears from existing worlds. Leave out refactors, docs, and tooling. Never mention the test server, panel, or join address.
