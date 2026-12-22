---
title: "Why we're building a robot Proving Ground in Manila"
slug: why-a-robot-proving-ground-in-manila
description: "Hotels are short of people for the work guests never see. We're setting up a small room in Manila where skilled people teach robots that work, then test them."
category: company
published: 2026-12-22
author: "Axession"
tags: [proving ground, hotel laundry, linen folding, robot testing, demonstrations]
cover: /images/blog/why-a-robot-proving-ground-in-manila/cover.jpg
coverAlt: "Two small robot arms on a table: a person's hands guide one while the other copies the motion and folds a towel, watched by three cameras"
coverCaption: "Illustration: the first Proving Ground setup"
draft: false
---

Hotels are running short of people for the work guests never see: folding linen, sorting laundry, restocking. We're setting up a small Proving Ground in Manila, where people who already do this work teach robots to do it. We then test those robots, honestly and in the open, before they go anywhere near a real hotel.

This is the first post in a weekly series. We'll show the setup, the process and the results, including the ones that don't work.

## Key facts

- In a Japan Tourism Agency survey of 522 accommodation businesses (December 2025 to January 2026), **72.2%** said they were short of staff. ([White Paper on Tourism 2026, Part I, p. 49](https://www.mlit.go.jp/kankocho/content/002011043.pdf))
- Hugging Face recommends recording **about 50 demonstrations** of a task as a starting point for teaching it to a small robot arm with its open SmolVLA model. ([LeRobot documentation](https://huggingface.co/docs/lerobot/smolvla))
- The same guide reports that 25 demonstrations weren't enough in their test: **the quality and number of demonstrations decide how well the robot learns.**

## Why start with back-of-house work?

It's repetitive, it happens in a controlled room, and it's hard to staff. Linen rooms and laundries have steady lighting, the same tables every day and a clear standard for what "done" looks like.

That makes them one of the first places a robot can take on real physical work in a hotel, long before it has to move around guests. It also frees the people there for the parts of the job that need judgement.

## Why Manila?

Filipinos already work in hotels, laundries and on cruise ships around the world. The people who know how a towel should be folded for a five-star room, quickly and the same way every time, are here.

We think people who do the job every day teach a robot better than someone who has never done it. That's an assumption, not a result, so we're going to test it.

## What is the Proving Ground?

To start, it's a table, a pair of low-cost open-source robot arms, three cameras and a pile of towels. The work runs in three steps:

1. **Demonstrate.** A skilled person guides one arm through the task while a second arm copies the motion. The cameras and the arm's joints record every try.
2. **Train.** We teach an open model, the kind anyone can download and check, from those recordings.
3. **Score.** We test the robot on fixed rules: how often it gets the task right, how fast, and what happens with a towel it has never seen. Only what passes moves on.

Everyone who demonstrates is paid and signs a consent form that explains how the recordings are used. Names and faces stay off the internet unless the person chooses otherwise.

## Why test in the open?

Hotels and laundries will only trust robots if the tests are honest. A demo video shows the one try that worked; a score shows all of them.

So we'll publish our setup and our pass mark before we run the test, then the numbers afterwards, whatever they are. If a task fails, that's useful too: it tells us what to try next.

## What happens next?

In January we run our first experiment: can a low-cost arm learn to fold a hand towel in half? And does it learn better from people with housekeeping or laundry experience than from people without it?

The next post covers the setup and how we'll score it. If you'd like to help teach robots real work, [join the Proving Ground](/operators?src=blog). If you build or deploy robots for hotels and laundries, [see how we work with robotics teams](/partners).
