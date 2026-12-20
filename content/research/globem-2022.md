---
title: Generalizing depression detection across years (GLOBEM)
plain: Can a model that spots signs of depression from phone and wearable data, trained on one year of students, still work on later years and new people? The analysis is built and tested on sample data. I'm waiting for approved access to the full dataset.
paper: Xu et al., NeurIPS Datasets and Benchmarks
year: 2022
field: Mental health · mobile sensing
outcome: in-progress
verdict: Pipeline built and tested on the sample data. Waiting on credentialed access to the full dataset.
contact: in-progress
started: 2026-12-09
updated: 2026-12-16
---

```flow
The question | Do depression-detection models trained on one year of data still work on later years and new people?
What it needs | The full dataset, which requires approved access and a data use agreement.
Done so far | Built and tested the whole analysis on the public sample data.
Where it stands | The access application is in review.
Next | Run the full analysis, and publish only summary results, as the data agreement requires.
```

## The question

This follows on from the [pooled phone-data recheck](/research/adler-2022). Phones and fitness trackers can record sleep, movement and activity, and researchers hope this data can flag depression early. A model is only useful, though, if it keeps working on people and years it wasn't trained on. GLOBEM is a large benchmark built to test exactly that.

## Where it stands

The analysis is built and runs on the public sample data. The full dataset requires approved access on PhysioNet and a data use agreement, and that application is in review. Nothing from the full data will be published here beyond summary results, as the agreement requires.

## Log

- **16 Dec 2026** — Data access application submitted.
- **9 Dec 2026** — Pipeline built on the sample data.
