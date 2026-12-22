---
title: "Can a low-cost robot arm learn to fold a towel?"
slug: can-a-low-cost-robot-arm-fold-a-towel
description: "Our first Proving Ground test: about 50 demonstrations, an open model and a hand towel. The setup, how we score it, and the pass mark we set before starting."
category: capture-and-data
published: 2027-01-07
author: "Axession"
tags: [proving ground, towel folding, SO-101, SmolVLA, robot testing]
cover: /images/blog/can-a-low-cost-robot-arm-fold-a-towel/cover.jpg
coverAlt: "A small robot arm folding a white towel on a dark table, watched by cameras, with a stopwatch and an empty scorecard on the wall"
coverCaption: "Illustration: the towel-folding test, before the first try"
draft: false
---

The robot arms have arrived. This month we find out whether a low-cost, open-source arm can learn to fold a hand towel in half from about 50 recorded demonstrations. Before we record a single one, here's exactly how we'll test it and what counts as a pass.

This is the second post in our weekly Proving Ground series. The first explained [why we're building a robot Proving Ground in Manila](/blog/why-a-robot-proving-ground-in-manila).

## Key facts

- **The arm:** the SO-101, an open-source pair of arms. You move one by hand and the other copies the motion. Its designs are public, and it's sold as a kit or pre-assembled. ([Seeed Studio](https://www.seeedstudio.com/SO-101-Low-Cost-AI-Arm-Kit-Pro-p-6427.html))
- **The model:** SmolVLA, an open model from Hugging Face. Its guide suggests about 50 recorded demonstrations to start, and training takes about four hours on a single high-end graphics card (an A100). ([LeRobot documentation](https://huggingface.co/docs/lerobot/smolvla))

## What's on the table?

The setup is deliberately simple, so anyone can repeat it:

- **One arm pair.** The leader arm is the one a person guides; the follower arm does the work.
- **Three cameras:** one overhead, one at the side and one on the follower arm's wrist.
- **Steady lights and a dark table cover,** so white towels stand out clearly.
- **Taped start positions,** so every try begins the same way.
- **A pile of hand towels** in mixed colours, plus a few the robot will never see during training.

Each demonstration records the camera videos and the arm's joint positions together. That pairing of what the robot sees and how it moved is what the model learns from.

## What exactly is the task?

Fold a flat hand towel in half. One fold, edges lined up.

It sounds easy, but cloth is hard for robots to handle. A towel has no fixed shape, it bunches when you grab it, and it looks different every time it lands. That's why we start with a single fold before trying anything a hotel linen room would actually accept.

## How do we score it?

We wrote the rules down before training, so we can't move the goalposts later:

- **A pass** means one fold, with the edges lined up within 3 cm, done in 45 seconds or less.
- **10 tries** on the towels used in training.
- **5 more tries** with a towel colour the robot has never seen. This shows whether it learned the task or just memorised the towels.
- Every try is filmed and counted, including the bad ones.

## What counts as success?

- **70% or better:** a pass. We add a second arm pair and move on to two-handed folding of bigger towels.
- **60–69%:** close. We record more demonstrations, up to about 200, and train again.
- **Below 60% after about 200 demonstrations:** we switch to simpler jobs first (sorting, stacking, bagging) and come back to folding with more data.

We set the pass mark high on purpose. A robot that folds right half the time doesn't help anyone in a real linen room.

## Who teaches the robot?

Two groups will record the same task: people with housekeeping or laundry experience, and people without it. We'll train a separate model on each group's demonstrations, plus one on both, and compare them.

That tests the idea behind the Proving Ground: that people who do the work every day are better teachers. If the numbers don't show it, we'll say so.

Everyone who demonstrates is paid and signs a consent form explaining how the recordings are used. Their names and faces stay off the internet unless they choose otherwise.

## What happens next?

Recording starts next week. The next post covers recording day: what it's like to teach a robot by hand, and what surprised us. The results follow the week after, whatever they are.

If you've done housekeeping or laundry work and want to help teach robots, [join the Proving Ground](/operators?src=blog). If you build or deploy robots for hotels and laundries, [see how we work with robotics teams](/partners).
