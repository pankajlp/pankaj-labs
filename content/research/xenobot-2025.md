---
title: Basal Xenobot transcriptomics
paper: Pai et al., Communications Biology
year: 2025
doi: 10.1038/s42003-025-08086-9
field: Biology · RNA-seq
outcome: partial
verdict: Differential expression reproduces in scale. The variability result comes mostly from the method, and the "unique" genes are expressed in ordinary organoids.
contact: shared
repo: https://github.com/pankajlp/xenobot-reanalysis
started: 2026-12-08
updated: 2026-12-08
---

## The claim

Xenobots, made from frog embryo cells freed from the rest of the embryo, express a set of uniquely upregulated genes and are more variable than embryos.

## What I found

- **Differential expression reproduces in scale:** 1,537 up and 5,463 down against the paper's 1,962 and 5,053.
- **The "greater variability" result comes mostly from the method.** Multiplying the pool standard error by √50 for Xenobots and √10 for embryos makes Xenobot CVs 2.24× larger before any biology. Without it, 65% of genes are more variable (not 96%).
- **The 537 "uniquely upregulated" genes are normal tailbud epidermis genes**, expressed at the same level in ordinary animal-cap organoids.
- **The thanatotranscriptome enrichment is real but small**, about 2×.
- **The gene-age claim doesn't hold**: the set is depleted of the oldest genes.

## Log

- **8 Dec 2026** — Rerun finished, repository made public, results shared with the authors.
