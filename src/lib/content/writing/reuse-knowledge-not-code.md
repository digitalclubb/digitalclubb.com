---
title: "Reuse knowledge, not code"
date: "2026-04-13"
summary: "Shared code was never really about DRY. It was about consistency and shared implementations aren't the only way to get it. Why shared abstractions break at scale, what AI changes about the cost of duplication and why reusing knowledge matters more than reusing code."
published: true
tags: ["engineering", "AI", "architecture", "opinion"]
---

A shared component library started as six well-scoped primitives. Over three years it grew into a tangled dependency serving fourteen teams. Every release needed coordinating across four time zones. Changing a single button variant took eleven weeks from proposal to production because the blast radius touched every consumer. Teams stopped asking for changes and started building workarounds.

The library that was meant to speed up delivery ended up slowing it down.

At enterprise scale that's normal and it starts with a principle most of us have never seriously questioned.

---

## Shared code was never really about DRY

Nobody builds a component library because they read a chapter on Don't Repeat Yourself. They build it for consistency: buttons that look the same, interactions that behave the same and patterns that hold across products and teams. DRY is the principle people quote, but consistency is what they're after.

That distinction matters, because my argument isn't with DRY. It's with the assumption that shared implementations are the best way to get consistency at scale.

Shared abstractions decay in a predictable way. They start simple, pick up edge cases from different teams and get harder to reason about, until every change has a wide impact. Something built for consistency turns into coupling and coupling at enterprise scale is a delivery risk.

Sandi Metz described this a decade ago in [The Wrong Abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction):

> "Duplication is far cheaper than the wrong abstraction."

She laid out the pattern clearly. A developer extracts duplication into a shared abstraction. Requirements shift, so the next developer adds a parameter, then a conditional. Each change makes sense on its own, but the abstraction builds up scar tissue until nobody dares touch it because nobody knows what it'll break.

Her answer was a healthier relationship with abstraction: recognise when it's wrong, unwind it and try again.

I'm arguing something next to that. The goal was always consistency, so the question is whether shared implementations are still the best way to get it.

---

## What has changed

AI has changed the cost of building software. Generating well-structured code from a clear specification is now quick. Logic that took a developer hours to write in 2020 can be re-implemented in minutes in 2026.

To be clear, AI has cut the cost of producing code. It hasn't cut the cost of producing *correct* code by the same amount. Generated code still needs testing, review and integration. The economics have shifted, but they haven't collapsed.

What has clearly changed is the ratio. Writing code used to be the expensive part and now it's one of the cheaper parts. Coordination, integration, understanding and maintenance were expensive before and still are.

Yet we still reach for shared implementations as the default answer to consistency. That habit formed under a cost structure that no longer applies.

---

## Reuse knowledge, not code

If code is cheap to produce, sharing implementations is worth less compared with the cost of maintaining them. What's still worth sharing is understanding.

So instead of asking how to share an implementation, ask what the canonical behaviour should be. What constraints matter? What are the non-negotiables? Consistency is still the goal. Only the mechanism changes.

A design system makes this concrete. The valuable part was never the npm package but the decisions encoded in it: spacing scales, colour semantics, interaction patterns and accessibility requirements. Those decisions are knowledge and the code is just how they get delivered. If ten teams implement the same specification independently and the results are consistent, you've got what you wanted and it doesn't matter that the code differs.

The obvious objection is that the package *enforces* those decisions. Take it away and you're relying on every team to read a specification correctly.

That's a weaker guarantee. But look at what the stronger one costs. A shared package at enterprise scale means version pinning across dozens of consumers, coordinated releases, migration guides, negotiations over breaking changes and a platform team that becomes a bottleneck for the consistency it was set up to protect. The enforcement is real, but so is the drag.

Enforcement clearly has value. What I'm questioning is whether its coordination cost is higher than the cost of occasional drift. At enough scale, it often is.

---

## What this looks like in practice

Most "rethink DRY" arguments stop at this point, so here's what it takes to do it.

**Specifications become the product.** Platform teams stop shipping packages and start shipping specifications precise enough for both people and AI to implement from. I don't mean vague design principles. I mean versioned, testable definitions of behaviour, constraints and acceptance criteria. If two engineers would read your specification differently, it's too loose for AI to implement reliably.

**Observability replaces enforcement.** Rather than enforcing reuse at build time, you monitor what exists across the organisation. Where does similar logic live? How has it diverged? Where are inconsistencies appearing that matter? The tooling for this at enterprise scale is still immature, but the building blocks are there: static analysis for structural similarity and AI for comparing implementations against specifications. Organisations investing here now will be in a better position than those doubling down on monolithic shared libraries.

**The "do not duplicate" list is explicit.** Some things should never be owned locally:

- Security-sensitive logic: authentication, authorisation, token handling
- Business rules with regulatory or compliance implications
- API contracts and shared domain types
- Accessibility guarantees with a legal obligation
- Data models that must stay consistent across services

These go beyond technical concerns. Getting authentication wrong in a local implementation is a vulnerability. Diverging on a data model that feeds a regulatory report is a compliance failure. The higher the cost of inconsistency, the stronger the case for a shared implementation with proper governance. Everything else is a candidate for local ownership.

**Remediation changes shape.** This is the hardest question. If fifty teams each have their own implementation and someone finds a critical vulnerability, what happens?

The shared library answer sounds clean: bump the version. In practice you publish the fix, explain the urgency, wait for fifty teams to update, chase the ones pinned to older versions, deal with builds broken by unrelated changes in the same release and manage the three teams who are two major versions behind.

In the knowledge-first model, good observability finds every instance of the affected pattern. AI generates targeted patches that account for local context. Those patches go in as pull requests that owning teams review and merge independently, with no shared dependency chain and no cascading version conflicts.

Neither model handles cross-cutting fixes well. The shared library centralises the fix and spreads the upgrade pain. The knowledge-first model spreads the fix and centralises the detection. Pick the pain you can manage.

---

## Where this breaks

Duplication increases the room for drift, inconsistent behaviour and repeated mistakes. Without good observability and clear standards, you get distributed chaos rather than distributed ownership.

It also puts more weight on individual teams to make good local decisions. Not every team can tell when they're diverging in a way that matters. A shared library makes that decision for them, so if you remove it something else has to fill the gap.

There's a maturity threshold too. Organisations without strong platform teams, consistent engineering standards and a habit of documenting things won't make this work. If your teams can't keep a README up to date, they can't run a knowledge-first model. It isn't a way to avoid discipline. It needs a different kind of discipline and more organisational maturity, not less.

---

## The goal hasn't changed

Consistency has always mattered. Shared implementations were a way of getting it, but we've treated the two as the same thing for so long that questioning the mechanism feels like questioning the goal. It isn't.

I expect the teams that move fastest to be the ones with the clearest shared understanding rather than the most shared libraries. Getting there means admitting that tools many of us built careers on might not be the best way to get the outcomes we care about any more. Consistency still matters. We just have better ways of getting it now.
