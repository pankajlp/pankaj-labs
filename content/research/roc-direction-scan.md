---
title: Does automatic ROC direction inflate person-specific prediction?
paper: Scan of 8 published studies
field: Methods
outcome: scan
verdict: 3 of 8 studies use pROC's flipping default; in two the inflation is measurable. A recurring, fixable issue, not a field-wide crisis.
contact: in-progress
repo: https://github.com/pankajlp/roc-direction-scan
started: 2026-11-03
updated: 2026-11-30
---

## The question

The [Fisher & Soyster recheck](/research/fisher-soyster-2019) found that `pROC`'s default `direction = "auto"` silently turned below-chance AUCs into above-chance ones. Was that a one-off, or a pattern in person-specific prediction studies?

## What I found

Of 8 studies with public code that compute AUC per person or on very small test sets:

- **3 use pROC's default.** In two, the inflation could be measured from the authors' shared outputs.
- **3 avoid it**, by fixing the direction or using a tool that doesn't flip.
- **2 use Python's `roc_auc_score`**, which never flips.

Two labs that had the problem later fixed it themselves.

## Log

- **30 Nov 2026** — Public version of the scan published.
- **3 Nov 2026** — Scan started.
