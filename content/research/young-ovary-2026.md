---
title: Can young ovary factors help an aging male brain?
plain: A preprint said blood plasma from young females, and transplanted young ovaries, both change gene activity in the brains of old male mice. I checked only the gene-activity data. The plasma effect holds up when you count mice instead of cells. The transplant effect doesn't.
paper: Huh et al., Research Square (preprint)
year: 2026
doi: 10.21203/rs.3.rs-10769557/v1
field: Neuroscience · single-nucleus RNA-seq
outcome: partial
verdict: With the mouse as the unit of analysis, young female plasma gives 294 genes at FDR < 0.05 and ovary transplantation gives none across the whole hippocampus.
contact: shared
repo: https://github.com/pankajlp/ovary-cognition-reanalysis
started: 2026-12-20
updated: 2026-12-25
---

```flow
The claim | Young female plasma and young ovary transplants both shift gene activity in old male brains.
What I used | The public gene-activity data: 20 mice, in five groups of four.
What I checked | Repeated the comparison counting each mouse once, not each of its thousands of cells.
What I found | Young female plasma changes 294 genes. Young male plasma changes 2. The transplants change none.
What it means | The gene data support the plasma result, but not the transplant result.
```

## What the study said

Female brains tend to hold up better with age. The preprint tested whether something made by young ovaries could pass that benefit to old male mice. Some mice got blood plasma from young females, others got transplanted young ovaries. Both were reported to improve cognition, increase the growth of new brain cells and change gene activity in the hippocampus, a region important for memory.

This check covers only the gene-activity data. The behaviour tests and other experiments are not part of it, and nothing here speaks to them.

## What I did

The study measured gene activity in tens of thousands of cell nuclei per group, and its statistics treated every nucleus as a separate result. But the treatment was given to mice, and there were only four in each group. Nuclei from the same mouse resemble each other, so counting them separately makes the evidence look far stronger than it is.

I added up the nuclei within each mouse and compared mouse with mouse.

## What I found

- **The female plasma effect holds.** 294 genes differ from mice given plain saline. Plasma from young males changes only 2, so the difference between the two is real in this data.
- **It shows up in nerve cells**, including the regions the preprint focuses on.
- **The ovary transplant effect doesn't appear.** No genes differ across the whole hippocampus. Looking at cell types separately turns up a single gene, and that one disappears when one unusually small sample is left out.

This doesn't show that transplants do nothing. Four mice per group can only reveal fairly large effects.

## Why it matters

If you ask four people the same question a thousand times each, you have heard from four people, not four thousand. The same mistake is common in studies of single cells, where it can turn ordinary differences between animals into apparent discoveries.

## For specialists

- **The issue:** the preprint uses Scanpy's Wilcoxon rank-sum test over nuclei (54,773 to 109,922 per group). The unit of randomisation is the mouse, n = 4 per group.
- **Whole hippocampus**, per-mouse pseudobulk with limma-voom, FDR < 0.05 (edgeR in brackets): young female plasma vs saline 294 (213); young male plasma vs saline 2 (2); ovary transplantation vs sham 0 (0); female vs male plasma 394 (288).
- **By cell class**, plasma vs saline: dentate gyrus 72, CA3 251, oligodendrocytes 0. Transplantation gives 0 in all three.
- **CA1** needs a lower nucleus threshold or one shallow library dropped. Plasma gives 57 or 64 genes. Transplantation gives 1 (Septin1, FDR 0.023) or 0 (FDR 0.070 for the same gene).
- **Library depth is uneven:** one saline mouse supplies about 48% of its group's nuclei and one sham mouse about 4%.
- **Limits:** cell classes come from marker scores, not the preprint's clustering, and CA1 and CA3 aren't cleanly separated. Astrocytes, OPCs and vascular cells were too sparse to test.
- **A correction for the data record:** GEO says nuclei were pooled by group. The files show one library per mouse, as the preprint's methods say.

## Log

- **25 Dec 2026** — Added the CA1 region and inhibitory neurons, which the first pass had left out.
- **20 Dec 2026** — Rerun finished, repository made public, results shared with the authors.
