---
title: Does automatic ROC direction inflate person-specific prediction?
plain: After finding a score-flipping software default in the smoking study, I checked eight other published studies for the same thing. Three use it, and in two the effect could be measured. It's a recurring, easy-to-fix problem, not a crisis.
paper: Scan of 8 published studies
field: Methods
outcome: scan
verdict: 3 of 8 studies use pROC's flipping default; in two the inflation is measurable. A recurring, fixable issue, not a field-wide crisis.
contact: in-progress
repo: https://github.com/pankajlp/roc-direction-scan
started: 2026-11-03
updated: 2026-11-30
---

```flow
The question | Was the score-flipping default in the smoking study a one-off, or does it show up elsewhere?
What I looked at | 8 published studies with public code that score each person, or very small groups, separately.
What I checked | Which tool and setting each study used to calculate its accuracy scores.
What I found | 3 use the flipping default, measurably so in 2. 3 avoid it, and 2 use a tool that never flips.
What it means | A recurring, easy-to-fix problem rather than a field-wide crisis. Two labs have already fixed it themselves.
```

## The question

In the [smoking study recheck](/research/fisher-soyster-2019), a default setting in a popular statistics package turned scores that were worse than a coin toss into scores that looked good. I wanted to know whether that was a one-off or a pattern.

The problem matters most when accuracy is calculated separately for each person, or on very small groups, because small samples throw up more below-chance scores for the setting to flip.

## What I did

I found 8 published studies of this kind that share their code, and checked how each one calculated its accuracy scores: which software it used and whether the flipping setting was switched on.

## What I found

- **3 studies use the flipping default.** In 2 of them, the authors' shared results were detailed enough to measure how much it raised their scores.
- **3 avoid it**, either by setting the direction themselves or by using a tool that doesn't flip.
- **2 use a different tool** that never flips scores.

Two labs that had the problem later fixed it on their own.

## Why it matters

The fix takes one line of code. Knowing the default exists is most of the battle, so this scan is mainly a warning for anyone scoring small samples with this package.

## For specialists

The default is `direction = "auto"` in R's `pROC`, which picks whichever direction gives AUC ≥ .5. The scan covers studies that compute AUC per person or on very small test sets. Of the 8 with public code, 3 use the default (inflation measurable from shared outputs in 2), 3 fix the direction or use a non-flipping tool, and 2 use Python's `roc_auc_score`, which never flips.

## Log

- **30 Nov 2026** — Public version of the scan published.
- **3 Nov 2026** — Scan started.
