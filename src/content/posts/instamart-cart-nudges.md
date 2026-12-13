---
title: "Why Instamart's *cart nudges* work"
subtitle: How small prompts at checkout raise basket size without making users feel pushed.
type: teardown
area: Quick commerce
date: 2026-12-14
readTime: 8
tldr:
  - Nudges appear only after intent is clear, so they feel like help, not ads
  - The free-delivery progress bar is the real hook, not the add-on cards
  - Missed chance - add-ons aren't tied to what's already in the cart
metrics:
  - label: Primary metric
    value: Average order value
  - label: Secondary
    value: Add-on attach rate
  - label: Guardrail
    value: Checkout drop-off
draft: false
---

:::insight{label="Sample article"}
This shows how every block looks. Replace the text and screenshots with your own teardown.
:::

## 1. The checkout moment

By the time someone reaches the cart, they've already decided to buy. That makes it the safest place to ask for "one more thing". The user isn't being interrupted mid-browse; they're reviewing what they picked, and a suggestion here feels closer to a reminder than a sales pitch.

:::annotated{src="/images/instamart-cart-nudges/cart-screen.png" caption="Fig 1. Cart screen (sample mockup)" pins="93,47;7,66;93,94"}
1. **Progress bar to free delivery** turns the delivery fee into a small goal the user wants to finish.
2. **Low-price add-ons** sit right under the bar, so the cheapest way to "complete the goal" is one tap away.
3. **The order button stays fixed**, so the nudge never blocks someone who just wants to check out.
:::

> The best nudge feels like help, not a sales pitch.

## 2. Why the progress bar does the heavy lifting

The add-on cards on their own are easy to ignore. Paired with a visible gap ("add ₹39 more"), they become the answer to a problem the user now cares about. This is goal-gradient behaviour: people speed up as they get close to finishing something.

:::insight
The add-ons don't sell themselves. The progress bar creates the reason to add them.
:::

## 3. What I'd change

Today the suggestions are generic impulse items. If they were based on what's already in the cart, they'd feel more relevant and more trustworthy.

::compare{before="/images/instamart-cart-nudges/before.png" after="/images/instamart-cart-nudges/after.png" beforeLabel="Today: generic add-ons" afterLabel="Proposed: bundles for this cart"}

:::improvement
Replace "You might have missed" with **"Frequently added together"**, built from the items already in the cart (bread → butter, eggs, jam). Run it as an A/B test on carts that are below the free-delivery threshold, and watch checkout drop-off as a guardrail so the extra choice doesn't slow people down.
:::
