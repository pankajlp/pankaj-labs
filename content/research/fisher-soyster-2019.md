---
title: Personalized prediction of smoking
plain: A study said personal models could predict when each smoker would next light up. A software default quietly turned worse-than-chance scores into good ones. Corrected, the predictions are weaker than reported but still better than chance.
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

```flow
The claim | Personal models, built from each smoker's own repeated check-ins, predict when that person will next smoke.
What I used | The authors' data, code, and each person's individual results.
What I checked | How each person's accuracy score was calculated by the software.
What I found | For seven people per method, a default setting flipped scores that were worse than a coin toss into scores that looked good.
What it means | Corrected average scores are .69 and .71 rather than .75 and .78: still above chance, but less than reported.
```

## What the study said

Smokers answered short questions several times a day. For each person, the researchers built a model to predict the moments when that person would smoke. They scored the models with a common accuracy measure on which 0.5 means no better than a coin toss and 1.0 means perfect, and reported average scores of about .75 and .78.

## What I did

The authors shared their data, code and every person's individual score, so I could check the calculation person by person.

## What I found

The software they used has a default setting that, whenever a model scores below 0.5, turns the scale upside down, so a 0.3 becomes a 0.7. A model that is worse than a coin toss ends up counted as a good one. That happened for seven people per method, and it pushed the averages up.

To see how much this matters, I gave the models random, shuffled answers. With the flip switched on, even pure noise scored about .62. With the flip removed, the real averages drop to .69 and .71.

## Why it matters

This is inflation, not a reversal: the predictions still beat chance after the fix. It is also an easy mistake to make, because the setting is the default. The authors shared everything needed to find it, which is exactly what made the check possible. It led to a follow-up: [does the same default appear in other studies?](/research/roc-direction-scan)

## For specialists

- **R's `pROC` package, left at its default `direction = "auto"`, turned below-chance AUCs into above-chance ones.** Seven people per method were affected.
- **Correcting this lowers the mean AUC** from .75 to .69 (elastic net) and from .78 to .71 (naive Bayes). Flipping reproduces the preprint's Table 3 for 51 and 52 of 52 people.
- **Flipping alone lifts pure noise:** shuffled labels score about .62 once below-chance values are flipped.
- **Sensitivity and specificity cutoffs were chosen on the test data.**
- **Time of day alone predicts at .61.**

The one-line check for anyone using `pROC`: compare `auc(roc(y ~ p))` with `auc(roc(y, p, direction = "<"))`.

## Log

- **3 Nov 2026** — Repository made public after the authors had seen the results.
- **2 Nov 2026** — Results shared with the authors.
