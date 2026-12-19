---
title: Predicting personality from smartphone behaviour
paper: Stachl et al., PNAS
year: 2020
doi: 10.1073/pnas.1920484117
field: Psychology · mobile sensing
outcome: holds
verdict: No data bug, headline numbers reproduce, and the main results survive training on two studies and predicting the third.
contact: not-yet
repo: https://github.com/pankajlp/stachl-replication
started: 2026-11-02
updated: 2026-11-30
---

## The claim

Patterns of phone use (calls, app use, music, mobility, night-time activity) predict Big Five personality, with 57% of trait dimensions predicted above chance.

## What I found

**The paper holds up.**

- **No data-processing bug.** The feature-to-label join is clean, nothing leaks, and tuning sits inside nested cross-validation.
- **The headline numbers reproduce**, including 20 of 35 dimensions significant under the authors' corrected test with Holm correction.
- **A stricter test the paper didn't run also holds:** train on two of the three studies, predict the third. Sociableness (.40) and Extraversion (.34) barely drop.
- **Conscientiousness is the weak spot.** It falls from .31 to .17 on held-out studies.
- **Effects are modest.** The best model explains about 13% of variance, and for emotional stability, age, gender and education alone do better than phone data.

## Log

- **30 Nov 2026** — Repository made public.
- **2 Nov 2026** — Rerun started from the authors' OSF materials.
