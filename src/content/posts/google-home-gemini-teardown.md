---
title: "Google Home with *Gemini*: a product teardown"
subtitle: Gemini makes Google Home far better at conversation. The opportunity now is to make it just as dependable at the basics.
type: teardown
area: Smart home
date: 2026-11-10
readTime: 5
tldr:
  - Gemini makes Google Home far better at conversation; the opportunity is making it just as dependable at the basics
  - Public review data shows users mostly want a say in the switch, and confidence that routines and simple commands keep working
  - "My three suggestions: a fast, exact path for simple commands, checking an action happened before saying \"done\", and moving a home over only when its routines still work"
draft: false
---

## Context

Google began replacing Google Assistant with Gemini on Nest speakers and displays in October 2025. The core upgrade is free, and extras like Gemini Live and camera search sit in Google Home Premium ($10 or $20 a month). Reliability was already on users' minds: in July 2025, Google's head of Home and Nest product publicly apologized for Assistant's reliability. Google has kept investing since, launching a $99.99 speaker built for Gemini in June 2026 and reporting up to 40% lower command latency.

Home matters because it's where people judge an assistant almost entirely on whether it does exactly what they said.

## What Gemini gets right

You can now talk naturally, correct yourself mid-sentence and combine requests in one go, and camera search on Premium is genuinely new. The direction is right. The opportunity is bringing the basics along with it.

## Where users are struggling

An Unstar analysis of 4,000 recent US Play Store reviews of the Google Home app (April to September 2026) found 136 detailed reviews about the switch to Gemini, and 80% of them were one-star.

:::bars{title="Wanting a choice in the switch is the top theme, ahead of any single bug" caption="Share of 136 Gemini-related Google Home reviews raising each theme; one review can raise several. Source: Unstar analysis of US Google Play reviews of the Google Home app, 13 Apr–8 Sep 2026." total="136" unit="reviews"}
- Switched without an opt-out | 38
- Routines or automations broke | 30
- Slower responses or device control | 23
- Asked for the classic Assistant | 15
- Music, radio or podcasts | 10
- Alarms, timers or reminders | 9
:::

The top theme isn't a bug. It's choice: users wanted a say in when they moved and an easy way back. After that come the everyday basics: routines, device control, music and timers. A few reviews also describe the assistant confirming actions that didn't happen, which matters more than its small count suggests.

The complaint share held at 8–13% of detailed reviews every month, which points to a design issue rather than one bad update. Review data skews negative, so it shows what breaks, not how often.

## The competition

Amazon's Alexa+ has been included for all US Prime members since February 2026, while Google charges separately for Premium. Google's strongest path is to lead on reliability and trust.

*Full disclosure: I spent a year as a software engineer on Alexa devices at Amazon. Everything here comes from public sources, and the opinions are my own.*

## Why it's happening

These are my hypotheses from public evidence.

1. **A language model is handling commands that need one exact answer**, which adds delay and occasional errors to things like lights and timers.
2. **The switch happened before every feature matched**, with no opt-out, so some routines broke quietly.
3. **Confirmations may reflect what the assistant intended, not the device's actual state**, which would explain false "done" messages.

## What I'd do

My goal would be that every household feels the upgrade made their home better, basics included. The metric I'd watch is the share of households with zero failed device commands in a week.

| Change | Success metric | Watch so it doesn't backfire |
| --- | --- | --- |
| **Check before "done":** confirm only after reading the device's actual state | False-confirmation rate | Added response time |
| **Fast path:** run simple commands directly; send open-ended ones to Gemini | Command success rate; p95 response time | Requests the fast path misunderstands |
| **Routine check before switching:** move a home over only when its routines pass, with 30 days to go back | Broken-routine reports per 1,000 homes | Pace of Gemini adoption |

:::improvement{label="Where I'd start"}
I'd ship the first change first. It's the smallest, and it does the most to protect trust.
:::

## Sources

All sources are public. No internal or confidential information is used.

- [Unstar — Google Home After Gemini: What 136 Bad Reviews Say (Sep 2026)](https://unstar.app/blog/google-home-gemini-voice-commands-worse-reviews-2026)
- [Android Central — Google finally heard your Nest and Assistant frustrations, promises a fix (Jul 2025)](https://www.androidcentral.com/accessories/smart-home/google-finally-heard-your-nest-and-assistant-frustrations-promises-a-fix)
- [Matter Alpha — Gemini for Home is rolling out for Google speakers and displays (Oct 2025)](https://www.matteralpha.com/news/gemini-for-home-is-rolling-out-for-google-speakers-and-displays)
- [eWeek — Google Gemini Home Speaker launches June 25 as $99.99 smart-home AI hub (Jun 2026)](https://www.eweek.com/news/google-gemini-home-speaker/)
- [MacRumors — Amazon's Alexa+ now free for all US Prime members (Feb 2026)](https://www.macrumors.com/2026/02/04/AMAZON-ALEXA-PLUS-PRIME/)
