---
title: Personalized prediction of loneliness and procrastination
plain: A study said short phone surveys could predict when a person would next feel lonely or put things off. A sorting mistake in the data meant the models were shown the answer they were meant to predict. Fixed, they do no better than guessing "same as last time".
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

```flow
The claim | A personal model, trained on one person's own phone surveys, can predict whether they'll feel lonely or procrastinate at the next survey.
What I used | The authors' shared data, their ready-made training and test sets, and their code.
What I checked | Which survey each "next" answer really came from, then rebuilt the sets in true time order.
What I found | 99% of the "next" answers were actually the previous one, because times were sorted like words instead of numbers.
What it means | With the order fixed, no method beats simply guessing the person will feel as they did last time.
```

## What the study said

People answered a short survey on their phone several times a day for weeks. For each person, the researchers trained a separate model to look at one survey and guess the answer at the next one: will this person feel lonely, or be procrastinating? The paper reported that these personal models worked.

## What I did

I reran the analysis from the files the authors shared. Before trusting any result, I checked something basic: when the model is asked to predict "the next survey", is it really being given the next one?

## What I found

It wasn't. The survey times had been sorted the way a computer sorts words, not numbers, so "10:00" came before "9:00". That shuffled the surveys out of order, and almost every "next" answer turned out to be the answer from the survey before. A model that is quietly shown the answer will look accurate.

When I put the surveys back in true time order and reran all three methods, none of them did better than the simplest possible guess: that each person will feel the same as they did at the last survey.

## Why it matters

Personal prediction is an appealing idea for mental-health apps. This result says that in this data the models had nothing to learn beyond "people tend to stay as they were". It doesn't say the idea can never work, only that this study doesn't show it.

## For specialists

- **The shipped train/test splits pair each survey's features with the previous survey's outcome.** Dates were sorted as text with unpadded hours, which put beeps out of clock order. 99.2% of outcomes match the beep before, not the one after.
- **Some test sets had labels injected** into them by the evaluation function.
- **Rebuilt correctly** (1,870 splits, next beep in clock order, no injection), no method beats simply carrying forward the last answer (AUC: .5 is chance, 1 is perfect):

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
