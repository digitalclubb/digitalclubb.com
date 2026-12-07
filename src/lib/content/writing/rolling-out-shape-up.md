---
title: "Rolling out Shape Up in a large organisation"
date: "2026-04-18"
summary: "Shape Up promises uninterrupted delivery cycles, real cooldowns and a healthier relationship with backlogs. Rolling it out in an established organisation is harder than it looks. What has worked, what pushes back and what I'm still working out."
published: true
tags: ["engineering", "leadership", "process", "delivery"]
---

[Chris Boakes](https://chrisboakes.com/) introduced me to Shape Up while we were at Houseful. I was sceptical at first: another methodology with new vocabulary, promising to fix whatever the last one didn't. Then we tried it, first with a subset of teams and then more widely and it's now in full swing across the organisation. It isn't perfect and short-lived teams still wobble, but delivery is predictable and stakeholders are properly involved in making bets rather than filling up sprints.

I'm now introducing Shape Up at another established organisation and it's harder this time. This is what I've learned from both.

---

## What Shape Up is

Shape Up is Basecamp's alternative to Scrum. It's [documented openly](https://basecamp.com/shapeup) if you want the full reference, but here's a summary.

Work happens in fixed cycles of uninterrupted delivery time, with a cooldown between cycles. Senior people shape pitches that describe a problem, a rough solution and its boundaries. At the start of each cycle a betting table decides which pitches get resourced and that's the bet. The team commits to landing the work at the shaped scope inside the cycle. If they can't, scope gets cut or the bet fails. Cycles don't get extended.

Most of the value comes from three ideas.

**Appetite replaces estimate.** Instead of asking how long something will take, you ask how much time it's worth. The first is a cost question and the second is a business question and only the second gets people to commit.

**Betting tables replace backlogs.** Stakeholders stop hoarding ideas and commit to a small number of them. Every cycle is a fresh decision about what matters most.

**Circuit breakers replace scope creep.** If the work won't fit in the cycle, you stop rather than slip. That sounds harsh until you see how quickly teams learn to shape better when they know the cycle won't bail them out.

None of this is revolutionary and most of the individual ideas exist elsewhere. What Shape Up does well is combine them into a system that protects focus and forces clear decisions about what to build.

---

## Why I think we need it

The Agile Manifesto was written in 2001 and Scrum was formalised in 1995. Both predate modern cloud, modern frontends, the distributed systems most companies now run and the whole mobile era. They're older than most of the engineers on my team.

Software has become far more complex, interconnected and dependent on third-party systems than anyone imagined when those frameworks were written. The way we plan and ship hasn't caught up. We still have standups, two-week sprints and backlogs that grow faster than anyone can refine them.

Shape Up isn't the final answer. AI and agentic workflows are already changing the question again. For now, though, it's the first process I've used that feels designed for how software is built today.

---

## What has worked

**Uninterrupted delivery time.** You can't ship anything meaningful in a two-week sprint. Meaningful work needs research, experimentation, iteration and real integration. Shape Up gives the team enough runway to deliver something of substance and that alone changes the quality of the conversation.

**Adapting the cycle length.** Basecamp uses six weeks, but that isn't gospel. We run two five-week cycles a quarter, with a two-week cooldown at the start of the quarter and a one-week cooldown between cycles. It isn't perfect, but it fits how the rest of the organisation plans. You can adjust it without breaking the spirit of the thing, so pick a length that suits your delivery rhythm rather than the one on the tin.

**Cooldowns are real time.** Most companies pay lip service to self-development. They say "use 10% of your sprint" and nobody does, because sprints feel too short to spare the hours. Shape Up builds dedicated cooldown time in between cycles. That's when engineers follow up side investigations, fix the tooling that's been annoying them for months or try a technology they've been reading about. A lot of innovation happens there and it was never going to arrive on a Jira ticket.

**A healthier relationship with backlogs.** Shape Up argues for decentralised lists and no central backlog. I've struggled with this one, especially when leading central teams that support lots of product teams. But Shape Up is right that backlogs eat time. I've seen backlogs grow to thousands of issues nobody ever looks at again.

Here's where I've landed. New items get added as they come up and during cooldowns each item gets two chances. If it doesn't make it into a cycle or get picked up in a cooldown across those two reviews, it's deleted. If it matters, it'll come back. The list stays small, the priorities stay current and we no longer spend hours grooming a graveyard.

---

## How I knew it was working

The clearest sign that Shape Up was working at Houseful wasn't delivery pace. It was how conversations with stakeholders changed.

Before Shape Up, product and engineering argued about priorities and timelines. Afterwards, we argued about appetite. "Is this worth six weeks to us?" is a very different question from "can you do it in six weeks?" The first asks the stakeholder to make a business trade-off. The second asks engineering to defend an estimate and that ends in negotiation rather than commitment.

Once stakeholders understood that a bet meant finishing or stopping, their behaviour changed. They shaped fewer pitches but shaped them better. They argued harder at the betting table and less during the cycle. Engineering stopped defending estimates and started defending the scope everyone had agreed. Most of the other improvements followed from that.

---

## Where it pushes back

Rolling Shape Up out in an established organisation is where the theory meets reality.

**Quarterly planning is hard-coded.** The company expects quarters, finance expects quarters and leadership reports in quarters. Pure Shape Up ignores all that. We adjusted the cycle length to fit cleanly inside a quarter, which is a concession to reality. You can fight that battle or work with it and I chose to work with it.

**Disciplines are siloed.** This is the one that hurts most. In a lot of established organisations, design does its own thing, backend and cloud engineers build APIs and UI engineers work from whatever design hands over. Shape Up assumes collaboration from the start, with a team in a room (real or virtual) shaping the work together. What can we realistically ship in five weeks? Where are the risks? What's the rough shape of the solution? Most large organisations aren't set up for this. Discipline leads have their own roadmaps and targets and sometimes their own processes, so getting people from different disciplines into shaping sessions takes more effort than the book suggests.

**Jira gets in the way.** The existing tooling was built around a traditional SDLC, with required fields, workflow assumptions and sprint artefacts everywhere. We worked around it at first, until we understood enough to make small tweaks. I wouldn't fight the tool first. Work out what you need, then adjust. Replacing Jira is a bigger project than changing how you deliver.

**Priorities change faster than cycles.** I'm still wrestling with this one. Shape Up should give you stability by protecting the cycle and quarterly planning should give you direction. But company priorities now shift more often than either of those rhythms assumes. You need to be able to pivot in the short term without losing the longer-term company vision and I don't have a clean answer yet. What has helped is keeping cycle scope narrow enough that a mid-cycle pivot is painful but survivable and keeping the vision explicit enough that any pivot has to justify itself against it.

---

## A playbook to try it yourself

Don't try to roll Shape Up out across the whole organisation at once. I've seen that fail. Start small, learn quickly and share everything.

**Before your first cycle**

- Pick two teams willing to experiment, not ten. If the change works at small scale it's cheap to expand and if it fails it's cheap to walk back.
- Agree a cycle length that fits your finance and leadership reporting rhythm. Six weeks isn't mandatory. We run two five-week cycles inside a quarter with cooldowns around them.
- Pair each team with a senior engineer who can help shape pitches. Shaping isn't just a product manager's job. It needs technical judgement about what can be built within the appetite.
- Find a programme manager willing to be your partner on documentation and accountability. They're your political cover in the wider organisation and the most underrated role in a rollout.

**Running the first cycle**

- Hold a real betting table before the cycle starts. Write down what's in, what's out and why, then share it.
- Protect the cycle. No mid-cycle additions. If urgent work lands, the conversation is about whether to kill an existing bet, not whether to stretch the cycle.
- Run a real cooldown at the end. That means protected time for self-development, tooling and exploration rather than catch-up time or an extra sprint.
- Compare what shipped with what was bet on. The difference is where you learn.

**After your first cycle**

- Share the outcome widely. Engineering rollouts live or die on the story people hear. If nobody outside the two teams knows what happened, the experiment has failed whatever the result.
- Tune the rhythm: cycle length, the shaping process and how cooldowns get used. Expect to adjust.
- Don't scale too fast. Add two more teams before you add ten.

Keep it small and deliberate and write everything down. That's how a new process survives contact with a big organisation.

---

## Why I enjoy it

I keep reaching for Shape Up because it's honest about how work gets done.

It forces proper conversations about scope and appetite instead of pretending estimates are predictions. It gives engineers protected time without them having to negotiate for it. And it treats disagreement about what to build as part of the process rather than something blocking it.

Standups and sprint planning ask what we're doing today. Shape Up asks whether this is still the right bet, which is harder to answer and more useful to the business. Every team I've run it with has ended up shipping fewer things and caring more about what they ship and that's what I want as an engineering leader.

---

## What AI changes

This is the open question. If [agentic workflows](/writing/agentic-sdlc) keep shortening the time between a specification and shipped code, do we still need cycles at all? Could this be the return of continuous delivery and Kanban, with shaping happening on a much shorter loop?

I don't know yet. My instinct is that cycles still matter because people still need protected time to think, collaborate and decide. Agents can produce code faster, but they can't decide what to build. Cycles may get shorter, cooldowns may change character and the balance between human and agent work inside a cycle will keep moving.

For now, Shape Up is the process I reach for. It's the first one in a long time that seems to respect both the complexity of modern software and the attention of the people building it.
