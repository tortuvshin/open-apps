---
name: TheoremOS
repoUrl: https://github.com/HuggingMath/theorem-os
category: developer-tools
stack: javascript
description: Lean 4 workbench and Linux CLI for planning, replaying, and checking mathematical proofs.
platforms:
  - web
  - linux
tags:
  - lean4
  - theorem-proving
  - formal-verification
bestFor:
  - Reviewing Lean 4 proof attempts and their compiler feedback.
  - Replaying a small proof repair locally before configuring a model.
whyListed:
  - The local replay records a rejected candidate and the independent acceptance result for the repair.
  - The archived cases show the formal statement, dependencies, and verification evidence together.
caveats:
  - The hosted workbench requires allowlist access and a user-provided model key.
  - The local CLI requires Linux and the dependencies listed in the setup guide.
addedAt: 2026-11-30
submittedBy: LikC1606
seo:
  title: TheoremOS Open Source Lean 4 Workbench
---

## Why it's listed

TheoremOS keeps the formal statement, task dependencies, and Lean diagnostics together. A Linux example checks two preset candidates. The first uses `rfl` on two natural-number identities. Lean accepts one and rejects the other. The repair uses `Nat.zero_add` and the runtime then checks the complete proof against the original goals. Readers can inspect the run record to see the failing diagnostic and the final result separately. The replay needs no model key. The web workbench source and Linux CLI are licensed under AGPL-3.0-only. [Linux replay example](https://github.com/HuggingMath/theorem-os/blob/main/examples/getting-started/README.md)

The hosted workbench is in an allowlist beta and uses your own model key. The public proof archive is available without an account. To see a complete proof project, open a case and switch to its process view to follow how tasks depended on one another. [Proof archive](https://theoremos.top/en/archive)
