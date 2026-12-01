---
name: TypeMatchup
repoUrl: https://github.com/lincyang720/type-chart-calculator
category: tools
stack: react
description: Check Pokémon type matchups and find defensive weaknesses shared by a team.
platforms:
  - web
links:
  website: https://www.typematchup.org/
licenses:
  - mit
tags:
  - pokemon
  - calculator
whyListed:
  - The same type rules support both a single matchup and a six-member team view.
bestFor:
  - Players comparing defensive coverage while choosing teammates.
  - Developers studying rule-based calculations in a React web app.
caveats:
  - A type multiplier alone does not predict damage for a particular move and stat spread.
addedAt: 2026-12-01
submittedBy: lincyang720
---

## Why it's listed

Try Ice against Dragon/Ground to see how two defensive multipliers combine to give a 4× weakness. The team calculator extends that question across up to six Pokémon, so players can see which teammates are vulnerable to the same attacking type.

For developers, the TypeScript matchup functions in `lib/typeCalculations.ts` and the React components in `components/` provide a concrete example of turning a small rules table into an interactive reference.

A useful comparison is an Electric attack against Water and then Water/Ground. Adding Ground changes the result from a weakness to an immunity. Both examples can be checked directly in the calculator before tracing the corresponding logic in the source.
