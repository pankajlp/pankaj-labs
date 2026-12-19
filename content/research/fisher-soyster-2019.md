---
title: Personalized prediction of smoking
paper: Fisher & Soyster, PsyArXiv preprint
year: 2019
doi: 10.31234/osf.io/e24v6
field: Psychology · idiographic prediction
outcome: partial
verdict: Below-chance AUCs were flipped before averaging, inflating mean AUC from .69 to .75. Prediction is still above chance.
contact: shared
repo: https://github.com/pankajlp/fisher-replication
started: 2026-11-02
updated: 2026-11-03
---

## The claim

Person-specific models built from intensive repeated measures can predict when each smoker will next smoke, with mean AUCs of .75 (elastic net) and .78 (naive Bayes).

## What I found

- **R's `pROC` package, left at its default `direction = "auto"`, turned below-chance AUCs into above-chance ones.** Seven people per method were affected.
- **Correcting this lowers the mean AUC** from .75 to .69 (elastic net) and from .78 to .71 (naive Bayes). Flipping reproduces the preprint's Table 3 for 51 and 52 of 52 people.
- **Flipping alone lifts pure noise:** shuffled labels score about .62 once below-chance values are flipped.
- **Sensitivity and specificity cutoffs were chosen on the test data.**
- **Time of day alone predicts at .61.**

This is inflation, not a reversal: after correction, prediction is still above chance. It's an easy default-setting mistake, and the authors shared data, code and per-person results, which is what made the check possible.

The one-line check for anyone using `pROC`: compare `auc(roc(y ~ p))` with `auc(roc(y, p, direction = "<"))`.

## Log

- **3 Nov 2026** — Repository made public after the authors had seen the results.
- **2 Nov 2026** — Results shared with the authors.

Follow-up: [does this happen elsewhere?](/research/roc-direction-scan)
