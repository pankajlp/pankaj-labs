---
title: Personalized prediction of loneliness and procrastination
paper: Beck & Jackson, Psychological Science
year: 2022
doi: 10.1177/09567976221093307
field: Psychology · experience sampling
outcome: does-not-hold
verdict: The models were predicting the previous survey, not the next one. With the labels fixed, no method beats persistence.
contact: not-yet
repo: https://github.com/pankajlp/beck-replication
started: 2026-10-29
updated: 2026-10-30
---

## The claim

Person-specific machine-learning models, trained on each participant's own experience-sampling surveys, can predict whether that person will feel lonely or procrastinate at the next survey.

## What I found

- **The shipped train/test splits pair each survey's features with the previous survey's outcome.** Dates were sorted as text with unpadded hours, which put beeps out of clock order. 99.2% of outcomes match the beep before, not the one after.
- **Some test sets had labels injected** into them by the evaluation function.
- **Rebuilt correctly** (1,870 splits, next beep in clock order, no injection), no method beats simply carrying forward the last answer:

| Method | Loneliness AUC | Procrastination AUC |
|---|---|---|
| BISCWIT | .561 | .504 |
| Elastic net | .541 | .498 |
| Random forest | .531 | .516 |
| Persistence | .547 | .514 |

The published per-model results do not replicate on the shipped data either, and picking the best of six methods on the test set lets random scores reach AUC ≈ .75.

## Log

- **30 Oct 2026** — Corrected-split rerun of all three methods finished. Null result.
- **29 Oct 2026** — Label misalignment found in the shipped data.
