---
title: Collective teratogen resistance in frog embryos (RNA-seq)
plain: A study said frog embryos raised in bigger groups resist a harmful chemical better, and that group size changes their gene activity in distinct ways. I checked only the gene-activity part. The analysis reproduces, but the data don't show the "distinct" patterns the paper describes.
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

```flow
The claim | Group size changes which genes embryos switch on, in distinct ways with and without a harmful chemical.
What I used | The public gene-activity data from the study.
What I checked | Reran the analysis, then directly tested whether the two gene lists really differ.
What I found | The results match, but two short lists that share no genes is what chance predicts. A direct test finds 5 genes out of 25,536.
What it means | The gene data don't show distinct patterns. The survival experiments weren't part of this check.
```

## What the study said

Frog embryos were raised alone or in groups, with or without a chemical that causes birth defects. The paper reported that embryos in groups resisted the chemical better, and that group size produced distinct patterns of gene activity with and without the chemical.

This check covers only the gene-activity data. The survival and face-shape experiments behind the main claim are not in this dataset, and nothing here speaks to them.

## What I did

I reran the gene analysis from the public data. The paper's evidence for "distinct" patterns is that the list of genes changed by group size without the chemical and the list with it share no genes. So I asked how many shared genes you would expect by chance, and ran the direct test for a difference.

## What I found

- **The analysis reproduces.** One list matches exactly, and the other comes out at 16 genes rather than 19.
- **No overlap is what chance predicts.** With lists this short out of more than 25,000 genes, you would expect them to share about 0.02 genes, so sharing none says nothing. The direct test for a difference finds only 5 genes out of 25,536.
- **At an earlier stage the paper found no effect**, but the embryos varied about three times as much there, which makes any effect much harder to detect.
- **The same genes move the opposite way at the earlier stage**, but stage and processing batch are tangled together in the data, so the cause can't be settled.

## Why it matters

"Two lists with nothing in common" sounds like strong evidence of a difference, but with short lists it is the expected result. The group-protection finding may well be real; the gene data just don't add the distinct signatures to it.

## For specialists

- **The pipeline reproduces.** The stage-35 control result (32 genes) reproduces exactly; thioridazine gives 16 genes rather than 19.
- **"Distinct signatures" doesn't follow from two non-overlapping lists.** For lists this size, zero overlap is what independence predicts (expected 0.02 genes). The interaction test is significant for 5 of 25,536 genes.
- **The stage-25 null is confounded with power:** biological variability is about three times higher there.
- **The stage-35 genes move the opposite way at stage 25**, but stage and batch are confounded, so the cause can't be settled from these files.

## Log

- **20 Dec 2026** — Rerun finished, repository made public, results shared with the authors.
