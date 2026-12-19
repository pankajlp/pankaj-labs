---
title: Do eye movements predict personality?
paper: Hoppe et al., Frontiers in Human Neuroscience
year: 2018
doi: 10.3389/fnhum.2018.00105
field: Psychology · eye tracking
outcome: partial
verdict: The pipeline reproduces, but with people rather than windows shuffled, only extraversion clears chance and no trait survives correction.
contact: shared
repo: https://github.com/pankajlp/hoppe-replication
started: 2026-11-04
updated: 2026-12-01
---

## The claim

Eye movements recorded during an everyday task predict four of the Big Five traits and perceived curiosity above chance.

## What I found

- **The pipeline reproduces.** Ported to Python 3, every trait's F1 lands within about .03 of the paper.
- **The confidence intervals only cover cross-validation noise.** They are bootstrapped over 100 reruns of the same 42 people.
- **The permutation test shuffles windows, not people.** Shuffling the 42 people's labels and rerunning the whole pipeline is the right null for a 42-person study.
- **Under that null, only extraversion clears chance (p = .02), and no trait survives Holm correction.**
- **Two feature bugs** (saccade n-grams read the wrong saccades; an error filter never fires). Fixing them *raises* F1 by .02 to .05, so they slightly hurt the authors' own results.

## Log

- **1 Dec 2026** — Plain-language summary added to the repository.
- **30 Nov 2026** — Repository made public.
- **5 Nov 2026** — Participant-level permutation tests finished; results shared with the authors.
