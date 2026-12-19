---
title: The Anthrobot transcriptome
paper: Gumuskaya et al., Advanced Science
year: 2025
doi: 10.1002/advs.202409330
field: Biology · RNA-seq
outcome: partial
verdict: The lab's pipeline reproduces. The stated gene cutoff doesn't match, FOXA2 goes the other way, and most changes are shared with standard airway culture.
contact: shared
repo: https://github.com/pankajlp/anthrobot-reanalysis
started: 2026-12-06
updated: 2026-12-08
---

## The claim

Anthrobots, self-assembling structures made from adult human airway cells, show a distinctive transcriptome including embryonic and ancient-gene signatures.

## What I found

- **The pipeline reproduces:** the same 22,518 genes and 8,971 differentially expressed genes against the paper's 8,992.
- **The stated cutoff doesn't match.** The 8,992 comes from FDR < 0.05 and |log2FC| > 1; the cutoff given in the paper yields about 1,460.
- **FOXA2 goes the opposite way** — down about 100-fold, in both passage experiments.
- **Standard air-liquid-interface culture shares about 57% of the changes**, including most "embryonic" markers.
- **No shift to ancient genes**, and the morula overlap is below chance.
- **The patterning GO terms are carried by motile-cilia genes.**
- **All 22 samples, re-quantified from raw reads, give the same picture.** 8 of the paper's 14 named-gene claims hold.

## Log

- **8 Dec 2026** — All 22 samples re-quantified from the raw reads.
- **7 Dec 2026** — Repository made public; results shared with the authors.
