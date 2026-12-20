---
title: Basal Xenobot transcriptomics
plain: Xenobots are clusters of frog embryo cells that move on their own once freed from the embryo. A study said they switch on a unique set of genes and vary more than embryos. The gene counts reproduce, but most of the extra variability comes from the calculation, and the "unique" genes also show up in ordinary frog-cell clusters.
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

```flow
The claim | Xenobots switch on a unique set of genes and are more variable than normal embryos.
What I used | The public gene-activity data for Xenobots and embryos.
What I checked | Reran the comparison, rechecked how variability was calculated, and compared with ordinary frog-cell clusters.
What I found | Gene counts match in scale, but a step in the calculation inflates Xenobot variability, and the "unique" genes are normal young-skin genes.
What it means | The "unique" genes aren't unique to Xenobots, and the variability gap is much smaller than reported.
```

## What the study said

Xenobots are made from frog embryo cells that are taken out of the embryo and left to grow on their own. They form small clusters that move about. The researchers measured which genes were switched on and reported two things: Xenobots switch on a set of genes not seen in normal embryos, and their gene activity varies more than embryos' does.

## What I did

I reran the comparison from the public data. Then I checked how "variability" was calculated, and compared the "unique" genes with frog-cell clusters grown the ordinary way, without becoming Xenobots.

## What I found

- **The basic comparison reproduces.** Roughly the same numbers of genes go up and down as in the paper.
- **Most of the extra variability comes from the calculation.** Samples were pools of many animals, and the method scaled each group's variability by its pool size: 50 for Xenobots and 10 for embryos. That alone makes Xenobots look more than twice as variable before any biology comes in. Without it, about two thirds of genes vary more in Xenobots, not nearly all of them.
- **The "unique" genes are the normal genes of young frog skin.** They are switched on just as much in ordinary frog-cell clusters.
- **A link to genes active after death is real but small.**
- **The claim about evolutionarily old genes doesn't hold.** The set actually has fewer of the oldest genes.

## Why it matters

Xenobots are a remarkable piece of engineering. What this check questions is narrower: whether their gene activity sets them apart. A fair comparison suggests it mostly doesn't.

## For specialists

- **Differential expression reproduces in scale:** 1,537 up and 5,463 down against the paper's 1,962 and 5,053.
- **The "greater variability" result comes mostly from the method.** Multiplying the pool standard error by √50 for Xenobots and √10 for embryos makes Xenobot CVs 2.24× larger before any biology. Without it, 65% of genes are more variable (not 96%).
- **The 537 "uniquely upregulated" genes are normal tailbud epidermis genes**, expressed at the same level in ordinary animal-cap organoids.
- **The thanatotranscriptome enrichment is real but small**, about 2×.
- **The gene-age claim doesn't hold**: the set is depleted of the oldest genes.

## Log

- **8 Dec 2026** — Rerun finished, repository made public, results shared with the authors.
