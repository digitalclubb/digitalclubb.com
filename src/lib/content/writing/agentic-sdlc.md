---
title: "Humans can't be the bottleneck: rethinking review in the agentic SDLC"
date: "2026-03-21"
summary: "AI is producing code faster than people can review it. Slowing it down isn't the answer. We need to change what review means, invest in pipelines and tooling that hold quality at machine speed and keep engineers close enough to their systems to make good decisions."
published: true
tags: ["engineering", "AI", "architecture"]
---

The unit of output is changing.

Early AI tools produced snippets: a function here, a completion there. The developer still did the structural work of deciding what to build and how it fitted into the rest of the system.

That model is already out of date. An engineer describes a change and an agent reads the repository, works out the structure, breaks the work into tasks, implements each one, runs validation and opens a pull request. This is happening now. Stripe's "Minions" and Spotify's "Honk" are AI systems embedded in engineering workflows, producing real changes against real repositories. Claude can split work across specialised subagents for planning, implementation and validation.

So the output is no longer a code suggestion but a finished unit of work and it arrives faster than anyone can review it. That's the problem I want to talk about.

---

## Human review doesn't scale

When AI produces more code, the instinct is to review more carefully. Break changes into smaller pull requests, limit the scope of generated work and gate everything on human approval.

That doesn't scale. If AI systems can generate, validate and iterate faster than a team can review, insisting on human review for every change turns review from a safeguard into a constraint. The bottleneck stops being implementation and becomes us.

I don't think we can keep doing code review the way we always have and still get the benefit of what AI offers. Removing human oversight isn't the answer either. What has to change is where that oversight sits.

---

## Pipelines and testing have to carry the weight

If people can't review every line, something else has to catch the problems. Our pipelines and test infrastructure end up carrying far more of the load than they ever have.

Most teams are underinvested here. A CI pipeline that runs a linter and a handful of unit tests was fine when humans wrote and reviewed every change. It isn't fine when AI is opening pull requests at machine speed.

Four things need to get stronger:

**Testing depth and coverage.** AI can write tests, but deciding what to test and where confidence should come from is still a human job. A passing pipeline has to mean the change is safe. If your tests don't catch regressions, no amount of human review will make up for it at this pace.

**Security analysis as a pipeline stage.** AI-generated code brings new attack surfaces. If an agent can write to a repository from natural language input, adversarial prompts and subtle vulnerabilities become real concerns. Security scanning can't be something bolted on for a quarterly audit. It needs to run on every change.

**Architectural validation.** Code can pass its tests and security scans and still be structurally wrong. It can add coupling, cross boundaries or duplicate logic in ways that compound over time. You need tooling that spots architectural drift.

**Quality metrics that point at the right places.** Rather than reading every diff, engineers need dashboards and signals that show where attention is needed: coverage gaps, complexity trends, dependency changes, pattern violations. The human role moves from gatekeeping individual changes to watching the health of the system.

Teams that adopt agentic workflows without strengthening their pipelines will ship faster and break more. The speed AI gives you is only worth as much as the infrastructure checking what it produces.

---

## Engineers need to stay close to the system

There's a quieter risk that doesn't get enough attention.

If engineers spend less time writing code, they lose familiarity with the systems they're responsible for. You learn how a system works by reading it, changing it and debugging it. Take that away and the knowledge fades.

It's easy to picture an engineer who spends the day writing prompts, reading summaries and approving pull requests without ever opening the code. That works until something breaks in a way that needs real understanding, such as a production incident, a performance cliff or an architectural decision that depends on knowing why the system was built the way it was.

Keeping that understanding takes deliberate effort:

- Periodic deep reviews where engineers read AI-generated changes in detail, to keep their understanding current rather than to approve them
- Architecture sessions that look beyond the current sprint and make people engage with how the system is evolving
- Documentation that stays current, because in this model it's context for AI systems and a record of decisions that might otherwise be lost, as well as a reference for other people
- Tooling that shows how the codebase is changing over time: trends as well as diffs, what's growing, what's drifting and where complexity is building up

I built [Implera](https://implera.ai) partly to explore this. I was less interested in code generation than in visibility. How do you keep engineers informed about what AI is producing without asking them to review every line? I haven't answered that yet, but I think it's the question that matters most.

---

## What orchestration looks like in practice

The engineer's role is moving from writing code to shaping the system that produces it.

Day to day, that means more time on things that used to be secondary. Defining constraints clearly enough that an AI can implement them. Writing specifications that cover security requirements, performance expectations and architectural patterns. Designing test strategies that check intent as well as correctness.

Prompt design is now an engineering skill. I don't mean "write better prompts". I mean that a badly defined specification doesn't just produce poor code. It introduces risk. The prompt is the spec and if it's ambiguous the output will be too.

It also means thinking about the system around the AI. What guardrails exist? How do you catch changes that are plausible but wrong? How do you keep dozens of generated changes a day consistent with each other? This is systems engineering applied to the development process itself.

---

## It's early

The tools are improving faster than our practices are adapting. Most teams still treat AI as a quicker way to write code. The ones who'll get the most from it are using it as a reason to rethink their whole delivery pipeline: stronger testing, better observability, clearer specifications and a deliberate effort to keep engineers close enough to their systems to make good calls when it counts.

Human review isn't going away, but it can't stay the main quality gate. Working out what replaces it is the job in front of us.
