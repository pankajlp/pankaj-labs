---
title: Does pooling mobile-sensing studies improve symptom prediction?
paper: Adler et al., PLOS ONE
year: 2022
doi: 10.1371/journal.pone.0266516
field: Mental health · mobile sensing
outcome: partial
verdict: The headline test reproduces to the digit. Table 6 reproduces once two pairs of column labels are swapped; tested across people, the pooling advantage mostly disappears.
contact: shared
repo: https://github.com/pankajlp/adler-replication
started: 2026-11-03
updated: 2026-11-30
---

## The claim

Models trained on two combined studies (CrossCheck and StudentLife) predict mental-health symptoms better than models trained on either study alone.

## What I found

- **The headline test reproduces exactly.** All three published Wilcoxon statistics match to the digit (W = 53,200, 63,089, 55,373).
- **Tested across people** instead of across 432 correlated hyperparameter configurations, the combined-data advantage is significant in 1 of 4 cells.
- **No configuration beats a training-median baseline.** The paper's mean baseline is weaker under mean absolute error.
- **A configuration chosen without the test person ties the median baseline.**
- **Table 6 reproduces exactly**, all 48 counts, once two pairs of column labels are swapped.

The authors released cleaned data and code, which made a full rerun possible.

## Log

- **30 Nov 2026** — Repository made public.
- **5 Nov 2026** — Table 6 reproduced with swapped column labels.
- **4 Nov 2026** — Full grid rerun finished; results shared with the authors.
