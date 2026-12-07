---
title: "A rugby coaching app for the parent who never played"
company: "Equal Play"
period: "2026"
summary: "A free rugby coaching app for minis and junior coaches, U7 to U12. 208 drills and 47 ready-made sessions held to RFU Regulation 15 for each age grade, a session planner that fits the pitch time you've booked and a match-day planner that gives every child a fair share of the game."
order: 4
published: true
url: "https://equalplay.io"
---

## Context

Most minis and junior rugby age groups in England are run by a parent who said yes because somebody had to. Plenty of them never played. They have full-time jobs, put Sunday's session together a day or two before and then run it at the side of a pitch, often in the rain with one bar of signal.

Equal Play started as a match-day planner for youth sport. I coach an U10 side and wanted every child to get the same share of the game without doing sums on the back of a team sheet. The drills, the sessions and the guides grew out of the same idea: whoever ends up running an age group should be able to give every child a safe, well run session that covers every part of the game their grade is ready for.

It's now one app for rugby coaches from U7 to U12. The match-day planner is still there, free for good, as the part of it that needs no account.

## Problem

- Rugby grows up in stages. RFU Regulation 15 brings in tackling at U9, rucks, mauls and the uncontested scrum at U10, kicking at U11 and no lineout at all below U14. A coach who never played won't know this and a general drill library won't tell them
- Drill libraries assume the coach has seen the drill go right before. A parent who never played can't tell when it's going wrong
- The paid tools fill that gap with video, which costs money and puts children on camera
- A session has to fit the hour the club booked, with water breaks and a kit list, then be shared with whoever helps on the day
- On match day a fixed rotation falls apart the moment one child turns up late, limps off or leaves early for a party
- Anything that stores a list of children's names becomes something to protect, delete on request and explain to parents

## Approach

### The age gate as a safety feature

The coach picks an age grade first and from then on the app only offers what that grade is allowed to do. A ruck drill never reaches an U8 coach. That's a safety job, so it isn't presented as a filter anybody can switch off.

Every claim about a grade links out to the RFU's own wording, because theirs is the version that counts to a referee. Each claim carries the season it was read against and a test fails the build once that date is more than a season old.

### Written for the parent who never played

Each of the 208 drills has a diagram showing the set-up on a pitch, what to shout and at least one fault: what it looks like when it's going wrong and the one thing to say. The diagrams animate the runs and passes, so a coach can see how a drill moves without video.

On top of the drills sit rules guides for each grade, four coaching guides for the phases that arrive part way through (tackling, rucking, scrums and kicking) and 76 short answers to what just happened on the pitch. All of it is written by hand rather than generated. An AI coach in the nav was the first idea and it failed on three counts: it needs signal at a wet pitch, nothing could hold it to Regulation 15 and a chat answer is invisible to the search that brings coaches in.

### Sessions that fit the evening

There are 47 ready-made sessions from U7 to U12, each saying what the squad should look like by the end. A session stretches or shrinks to the minutes the coach has, keeping its shape and its water breaks. Any block can be swapped for another drill doing the same work that's legal at the grade. Carousels run several stations at once, one parent on each, which is how a Sunday with twenty children and four helpers actually works.

A session goes out as a link the other coaches can read without an account, or as a print sheet for parents helping out. At the pitch, present mode shows one block at a time with a countdown and keeps the screen awake.

The app also tracks which themes have been coached and lays out the next few weeks least covered first, so handling doesn't get four Tuesdays running while evasion gets none.

### Fair minutes on match day

The rotation planner uses a fairness-debt model. Each child carries the game time they were owed for the games they were around for, minus what they've actually had. Whoever is owed the most goes on next, with ties broken by time since they last played. Past games are locked and the remaining games are worked out again on every change, so a late arrival or an injury needs no special case.

It checks the RFU's Half Game Rule as it goes and says plainly when no rotation can get everybody there, because once more than twice as many children turn up as go on the pitch somebody will finish under it. There's nothing rugby-specific in the maths, so it works for football or netball too.

### Nothing about a child

Player names live in localStorage on the coach's phone and never reach a server. There's no roster in a database and no attendance register. If a parent asks for their child to be removed, the coach deletes a name on their own phone.

An account is only needed for what has to persist: saved sessions and starred drills. Every drill, session and guide can be read without one.

### Technical decisions

Vanilla TypeScript and Vite with no framework and no CSS framework, on Cloudflare Workers. This is the one side project that isn't SvelteKit. Most of the weight is written content rather than code, so the DOM stays plain and the bundle goes on drills.

It ships as three documents. The marketing homepage is static HTML with no JavaScript. The match-day planner at `/planner` is its own Vite entry, so `@supabase/supabase-js` never lands on the page search engines send people to. It's about 15 kB gzipped. The app at `/hub` carries the catalogue, the planner and the account. They share one shell, one navigation and one manifest, so a coach sees one product.

Drill content isn't in the database. It ships in the bundle, which is what makes the whole catalogue readable with no signal. Supabase holds only accounts plus two tables, saved sessions and favourites, both scoped by row level security. Writes go to the device first and push to the server when a signal turns up. The only server code is one Worker route that deletes an account.

The same content is published twice: once in the app and once as around 200 static pages generated at build, one per drill, per theme per grade, per rules guide and per answer. The app is `noindex` and a hash route is one URL to a crawler, so without those pages search engines couldn't read any of it.

There are 909 unit and integration tests plus 220 Playwright tests. Three carry more weight than the rest: one stops a ruck drill reaching an U8 coach, one exercises persistence with the server off and one enforces the house copy style across every drill and page.

## Tradeoffs

### Rugby only

The first version was sport-agnostic. Dropping that is what made the age gate possible, because the rules that keep a drill safe are specific to one sport and one governing body. The match-day planner stayed generic since fairness maths doesn't care about the sport.

### Written rather than generated

Every drill, guide and answer is written by hand and checked against the RFU's appendices. That's slow and it limits how much content there is. It's also the only way to make a safety promise about it.

### Words and diagrams over video

No video means no filming children and no hosting bill. It also means a coach has to read a description of the drill going wrong rather than watch it.

### Player names stay on the phone

Nothing about a child can leak because nothing is sent. The cost is that a coach who loses their phone loses their squad list and match-day history can't follow them to a new device.

### Free with no ads

There's no paid tier and nothing sold. That keeps the advice free of anything to sell, but the app has to stay cheap enough to run on a side project budget.

### No funnel measurement

Cloudflare Web Analytics counts page views and nothing else. The custom events that tracked planner users moving into the app went in the move from Vercel. Whether the free planner feeds the app is now a guess.

## Outcome

Equal Play is live and free at equalplay.io, with 208 drills, 47 ready-made sessions and rules guides for every grade from U7 to U12. It was built for the U10 side I coach.

What a coach wants next is still a guess until more coaches outside my club have used it for a few weeks. The next piece of work is letting a club add its own drills, which needs the age gate scoped first, because a coach could tag a ruck drill U8 and the one promise that matters would be gone.
