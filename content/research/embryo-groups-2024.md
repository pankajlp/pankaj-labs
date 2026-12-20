---
title: Collective teratogen resistance in frog embryos (RNA-seq)
paper: Kuchling et al., Nature Communications
year: 2024
doi: 10.1038/s41467-023-44522-2
field: Biology · RNA-seq
outcome: partial
verdict: The pipeline reproduces, but "distinct transcriptional signatures" doesn't follow from two non-overlapping gene lists.
contact: shared
repo: https://github.com/pankajlp/embryo-groups-reanalysis
started: 2026-12-20
updated: 2026-12-20
---

## The claim

Embryos raised in larger groups resist a teratogen better, and group size produces distinct transcriptional signatures with and without the teratogen.

This rerun covers only the RNA-seq. The survival and craniofacial experiments behind the main claim are not in this dataset, and nothing here speaks to them.

## What I found

- **The pipeline reproduces.** The stage-35 control result (32 genes) reproduces exactly; thioridazine gives 16 genes rather than 19.
- **"Distinct signatures" doesn't follow from two non-overlapping lists.** For lists this size, zero overlap is what independence predicts (expected 0.02 genes). The interaction test is significant for 5 of 25,536 genes.
- **The stage-25 null is confounded with power:** biological variability is about three times higher there.
- **The stage-35 genes move the opposite way at stage 25**, but stage and batch are confounded, so the cause can't be settled from these files.

## Log

- **20 Dec 2026** — Rerun finished, repository made public, results shared with the authors.
