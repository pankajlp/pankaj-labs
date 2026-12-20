---
title: Predicting personality from smartphone behaviour
plain: A large study said the way people use their phones reveals parts of their personality. I reran it from the authors' own files and added a harder test. It holds up, though the effects are modest.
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

```flow
The claim | How people use their phones (calls, apps, music, movement, night-time activity) predicts their personality.
What I used | The authors' data and code, shared on OSF.
What I checked | Looked for data mistakes, reran everything, then trained on two of the three studies and predicted the third.
What I found | No mistakes. The main numbers match, and sociability and extraversion barely drop on the harder test.
What it means | The finding is real but modest: the best model explains about 13% of the differences between people.
```

## What the study said

The researchers recorded how people used their phones: calls, apps, music, how much they moved around, and what they did at night. The same people filled in personality questionnaires. The paper reported that phone use could predict many personality traits better than chance.

## What I did

I reran the whole analysis from the materials the authors shared, looking first for the kinds of data mistakes I've found in other studies. Then I added a harder test the paper didn't run. The data came from three separate studies, so I trained the models on two of them and checked how well they predicted the people in the third, whom they had never seen.

## What I found

There were no data mistakes, and the main numbers came out the same as in the paper. On the harder test, predictions of how sociable and how extraverted someone is barely changed. Conscientiousness (how organised and careful someone is) was the weak spot: it held up much less well on new people.

## Why it matters

This is what a sound result looks like when it's checked: it survives. It's also a reminder to read the size of an effect, not just whether it exists. Phone data explains a modest share of personality, and for emotional stability, simply knowing someone's age, gender and education does better.

## For specialists

- **No data-processing bug.** The feature-to-label join is clean, nothing leaks, and tuning sits inside nested cross-validation.
- **The headline numbers reproduce**, including 20 of 35 dimensions significant under the authors' corrected test with Holm correction.
- **A stricter test the paper didn't run also holds:** train on two of the three studies, predict the third. Sociableness (.40) and Extraversion (.34) barely drop.
- **Conscientiousness is the weak spot.** It falls from .31 to .17 on held-out studies.
- **Effects are modest.** The best model explains about 13% of variance, and for emotional stability, age, gender and education alone do better than phone data.

## Log

- **30 Nov 2026** — Repository made public.
- **2 Nov 2026** — Rerun started from the authors' OSF materials.
