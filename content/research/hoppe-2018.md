---
title: Do eye movements predict personality?
plain: A study said the way your eyes move during an everyday task reveals your personality. The analysis reproduces, but with a fairer test of whether the results beat luck, only one trait clears the bar, and none do once you allow for testing several traits at once.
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

```flow
The claim | Eye movements recorded during an everyday task predict four of the Big Five personality traits, and curiosity.
What I used | The authors' eye-tracking data and code, which I moved to a current version of Python.
What I checked | Reran it, then tested against luck by shuffling the 42 people rather than short slices of recording.
What I found | The scores match the paper, but only extraversion beats luck, and nothing survives a correction for testing several traits.
What it means | With 42 people, this data can't yet show that eye movements predict personality.
```

## What the study said

42 people wore eye trackers while going about an everyday task, and filled in personality questionnaires. The researchers trained models on the eye movements and reported that four of the five main personality traits, and curiosity, could be predicted better than chance.

## What I did

I reran the analysis from the authors' data and code. Then I looked closely at how they tested "better than chance".

The usual way is to shuffle: give the models the wrong person's personality scores, rerun everything many times, and see how often luck alone does as well as the real result. The paper shuffled short slices of each recording. But the question is about people, and there were only 42 of them, so the fair test is to shuffle the people.

## What I found

The models scored about the same as in the paper. Under the fairer, shuffle-the-people test, only extraversion did better than luck. When you test several traits at once, some will pass by luck alone, and the standard correction for that leaves no trait above chance.

I also found two small bugs in how the eye-movement features were calculated. Fixing them slightly *improves* the models, so they worked against the authors, not for them.

## Why it matters

The idea may still be right, but 42 people is too few to show it with this method. A test against luck has to match the question being asked: here, whether eye movements tell people apart.

## For specialists

- **The pipeline reproduces.** Ported to Python 3, every trait's F1 lands within about .03 of the paper.
- **The confidence intervals only cover cross-validation noise.** They are bootstrapped over 100 reruns of the same 42 people.
- **The permutation test shuffles windows, not people.** Shuffling the 42 people's labels and rerunning the whole pipeline is the right null for a 42-person study.
- **Under that null, only extraversion clears chance (p = .02), and no trait survives Holm correction.**
- **Two feature bugs** (saccade n-grams read the wrong saccades; an error filter never fires). Fixing them *raises* F1 by .02 to .05, so they slightly hurt the authors' own results.

## Log

- **1 Dec 2026** — Plain-language summary added to the repository.
- **30 Nov 2026** — Repository made public.
- **5 Nov 2026** — Participant-level permutation tests finished; results shared with the authors.
