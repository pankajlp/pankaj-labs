---
title: Does pooling mobile-sensing studies improve symptom prediction?
plain: A study said combining phone data from two studies predicts mental-health symptoms better than either study alone. The main test reproduces exactly, but the advantage mostly disappears when it's checked person by person, and no model beats a very simple guess.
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

```flow
The claim | Models trained on phone data pooled from two studies predict mental-health symptoms better than models trained on one.
What I used | The authors' cleaned data and code.
What I checked | Reran all 432 model settings, then asked whether pooling helps across people rather than across settings.
What I found | The main test matches to the digit, but across people the advantage holds in 1 of 4 comparisons, and no model beats a simple baseline.
What it means | The benefit of pooling is fragile. One results table also had two pairs of column labels swapped.
```

## What the study said

Phones can record how people sleep, move and use their devices. Two research projects, CrossCheck and StudentLife, collected this kind of data alongside mental-health symptom scores. The paper asked whether a model trained on both projects' data predicts symptoms better than a model trained on just one, and reported that it does.

## What I did

The authors released cleaned data and code, so I could rerun everything: all 432 combinations of model settings the paper tried. Then I changed one thing about the test. The paper compared the settings against each other, but those settings are close variations of the same models, so they aren't independent pieces of evidence. I compared across people instead: does pooling give better predictions for most individuals?

## What I found

The paper's own test came out exactly as published, to the last digit. But tested across people, the pooling advantage held in only 1 of the 4 comparisons.

I also compared every model with a very simple guess: predicting the middle value from the training data for everyone. None of the models beat it.

One results table matched exactly once two pairs of column labels were swapped: a labelling slip, not a data problem.

## Why it matters

Pooling data is a reasonable idea, and the authors' openness made this full check possible. But how a result is tested matters as much as the data. Here, a test that treats each person as one piece of evidence finds the benefit much weaker than reported.

## For specialists

- **The headline test reproduces exactly.** All three published Wilcoxon statistics match to the digit (W = 53,200, 63,089, 55,373).
- **Tested across people** instead of across 432 correlated hyperparameter configurations, the combined-data advantage is significant in 1 of 4 cells.
- **No configuration beats a training-median baseline.** The paper's mean baseline is weaker under mean absolute error.
- **A configuration chosen without the test person ties the median baseline.**
- **Table 6 reproduces exactly**, all 48 counts, once two pairs of column labels are swapped.

## Log

- **30 Nov 2026** — Repository made public.
- **5 Nov 2026** — Table 6 reproduced with swapped column labels.
- **4 Nov 2026** — Full grid rerun finished; results shared with the authors.
