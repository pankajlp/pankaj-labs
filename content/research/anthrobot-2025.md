---
title: The Anthrobot transcriptome
plain: Anthrobots are tiny moving clusters grown from adult human airway cells, and a study said they switch on an unusual, embryo-like set of genes. The lab's analysis reproduces, but much of what looks special also happens when airway cells are grown the ordinary way.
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

```flow
The claim | Anthrobots switch on a distinctive set of genes, including embryo-like and evolutionarily ancient ones.
What I used | The public gene-activity data for all 22 samples and the lab's analysis steps.
What I checked | Reran the analysis, re-measured every sample from the raw data, and compared with airway cells grown the standard way.
What I found | The counts match, but the stated cutoff doesn't, one headline gene moves the other way, and over half the changes also happen in standard culture.
What it means | Much of what looks unique to Anthrobots is what airway cells do in a dish. 8 of the paper's 14 named-gene claims hold.
```

## What the study said

Anthrobots are small clusters that assemble themselves from adult human airway (windpipe) cells and swim using tiny hairs called cilia. The researchers measured which genes were switched on in them and reported an unusual pattern, including genes associated with embryos and with very ancient stages of evolution.

## What I did

The lab published its raw data, so I reran the analysis and then re-measured all 22 samples from scratch. Then I asked the question that matters for "unusual": compared with what? I compared Anthrobots with the same kind of airway cells grown in the standard lab way.

## What I found

The basic analysis reproduces: nearly the same number of genes change as the paper reports. But a few things don't line up:

- **The cutoff described in the paper gives a much smaller list.** The reported number comes from a different, looser cutoff.
- **One headline gene, FOXA2, moves the opposite way to the paper's account.** In the data it drops about 100-fold, in both experiments.
- **Over half the changes also appear in airway cells grown the standard way**, including most of the "embryonic" markers.
- **There is no shift towards ancient genes.**
- **The "body patterning" signal comes from cilia genes**, which makes sense for cells that swim with cilia.

Of the 14 specific gene claims in the paper, 8 hold.

## Why it matters

Something that looks new needs the right comparison. Anthrobots are a striking idea, but much of their gene activity is what airway cells do in any dish.

## For specialists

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
