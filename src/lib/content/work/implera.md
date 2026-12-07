---
title: "Testing whether AI agents can use a website"
company: "Implera"
period: "2026"
summary: "A free scan that sends real AI agents to a website to do real tasks, such as finding a price or reaching checkout. It shows where they get stuck, films every failure and ranks the fixes by the points they add to an Agent Score with a published method."
order: 2
published: true
url: "https://implera.ai"
---

## Context

People are starting to hand tasks to AI agents. ChatGPT, Claude and Perplexity fetch pages for search, browser agents click through sites on someone's behalf and computer-use agents work from screenshots. A site that works for people may not work for any of them.

Implera tests whether agents can use a website. It went from first commit on 26 November 2026 to live on implera.ai on 2 December 2026.

## Problem

Site owners have no way to see their site the way an agent does. The tools that exist check markup: is there structured data, is robots.txt valid, does the page pass an accessibility audit. None of that tells you whether an agent got the price right or reached checkout.

Before building anything, I ran a private research study to test that assumption: real agents on 30 UK websites, six each of shops, software services, professional services, local businesses and publishers. 705 runs across 52 tasks, each with a hand-verified answer.

- On 21 of the 30 sites, what agents managed disagreed with what a static check of the page predicted
- In 15 task and mode pairs the markup looked fine and agents still failed
- In 38 the markup looked lacking and agents got through anyway
- On shops, agents reading the accessibility tree completed 96% of tasks; agents reading screenshots completed 45% on the same shops and tasks

A score built only from markup would have been wrong in both directions. That result gated the rest of the build.

## Approach

### A scan as the front door

Enter an address, no sign-up. The scan reads robots.txt, the homepage and up to five more pages to work out what kind of site it is, then sets standard tasks for that kind: find a product price, reach checkout, find opening hours, reach an enquiry form.

Nobody checks a site's answers by hand before a scan, so tasks only exist where the answer can be proven from the site itself. A price counts only when the price in the product's structured data is also printed on the page. Every site also gets a question its own pages answer, drafted by Claude Haiku and kept only if the sentence it quotes appears word for word on the page. Where no answer can be proven, the task is left out and the report says why.

### Three ways agents read a page

I can't run every company's agent, so each task runs five times in each of the three ways agents see a page:

- **Text:** the raw HTML with no JavaScript, as search fetchers and retrieval bots read it
- **Structure:** the accessibility tree, as most browser agents read it
- **Vision:** screenshots, clicking by position, as computer-use agents work

Results read like cross-browser testing. A size picker with no selected state passes in Structure if the role and name are there, then fails in Vision because nothing on screen shows what changed.

### Pass or fail

Code decides pass or fail from where the agent ended up: the page it reached, the price it read, the form it found. The agent's claim never counts. Prices, times, dates and phone numbers are compared as values. When code can't tell whether an answer in words is right, the run is shown as unconfirmed and left out of the score rather than counted against the site.

Routine runs use Claude Haiku 5.5. Every failure is rerun with Claude Sonnet 5.5 and only counts if that run fails too. In the research, the stronger model passed 15 of 38 reruns the routine model had failed, so without confirmation nearly 40% of those failures would have been wrong.

### The Agent Score

Four pillars, each with published weights: Act (can agents complete the job, 30%), Understand (can agents read the page, 30%), Access (can agents get in, 20%) and Trust (is what agents read true, 20%). Journeys carry the most weight because they're the only direct measure. Bands follow Lighthouse: good from 90.

Five runs is a small sample, so every rate carries a 95% Wilson score interval and the score comes with a likely range. A rescan only reports a change when the new score falls outside the old one's range. The method is versioned and published in full, and the method page reads its weights and thresholds from the same engine module that scores a scan, so the page can't drift from what a report does.

### Evidence

Every run is recorded step by step: a screenshot after each action, the agent's own words before it acts and a waterfall of where the time went. Fixes are ranked by the points they add, each with the published standard it follows, how to check it worked and a prompt to paste into Claude, ChatGPT or Cursor.

### Technical decisions

SvelteKit 3 with Svelte 5 runes, TypeScript and plain CSS on Cloudflare Workers. Marketing pages stay under a 30 KB JavaScript budget enforced in CI, with no third-party scripts.

The scan engine is one package, built once and run everywhere. It ran the research locally, then shipped unchanged as a container image on Cloudflare Containers: Chromium behind an egress proxy. Each scan is a Cloudflare Workflow whose steps retry safely, so a container killed mid-scan picks up where it stopped. A governor Durable Object shares the engines between scans and holds a daily model budget. Reports and screenshots live in R2 in the EU. The scan service has no public route; only the website reaches it, through a service binding.

The agent loop is my own thin loop on the Claude Messages API with Playwright actions as tools, plus prompt caching. A passing run is saved as a script, so a rescan replays the same path and only calls the model to read an answer or where a step no longer works. An unchanged site gets the same result and costs far less to rescan.

Every scanned page is treated as hostile. Only ports 80 and 443 are allowed, every host is resolved and checked against private and special-use addresses and every redirect and browser request is checked again. Scanned HTML is never rendered. No secret enters the model's context. Agents test as ImpleraBot, obey robots.txt and stop before any payment field.

The test suite has 670 tests across 47 files, including real Chromium in CI. CI also loads every page in a real browser against the build: axe at WCAG 2.2 AA in both themes, CSP and console errors, visible focus and lab LCP and CLS with Lighthouse's mobile throttling. Semgrep and `pnpm audit` run on every pull request.

It uses the same SvelteKit-first approach as my other side projects and ships from one person's evenings.

## Tradeoffs

### Real agents over static checks

Static checks are fast, free and repeatable. Agent runs are slow, cost money and vary from run to run. The research showed static checks alone are wrong on most sites, so journeys carry the score. The cost is a scan that takes minutes rather than seconds, plus five runs per task and mode with intervals that show the variation.

### Proven answers only

A scan only sets a task when the site proves its own answer. That means some sites get fewer tasks than they deserve, and a site with no provable answers gets no Agent Score at all. The alternative was letting a model judge whether an answer looked right, which would have made every score unverifiable.

### Three modes instead of named agents

The report can't tell you how ChatGPT's agent specifically behaves. Testing the three ways all agents read a page is a stand-in. It also doesn't need changing every time an AI company launches a new agent.

### An identified bot

Implera tests as ImpleraBot and never poses as another company's agent. So it can't tell you how a firewall treats GPTBot or ClaudeBot directly, only what robots.txt says to each named agent and how the firewall answered ImpleraBot. Posing as someone else's crawler would cover more. It would also lose site owners' trust.

### Hard limits on spend

A $5 daily model budget, four engines and abuse limits per connection and per network mean a busy day queues people rather than failing them. In a load test, 500 scans started in the same minute all got a report link and a queue position, and the queue drained in about 50 minutes. The cost is waiting: a scan started in that minute could take up to 50 minutes to begin.

### Launched before the research gates closed

I launched with 7-day replays, repeatability on 30 sites and a practitioner review of reports still open. Waiting for every gate would have meant weeks without a single real scan. The method page says what has been validated and what hasn't, so the gaps are public.

## Outcome

Implera is live on implera.ai with free scans and no sign-up. Its own scan scored 99, with a range of 94 to 100.

The static checks have been tested by hand: on 40 UK sites, 250 of 251 results agreed with a person checking the site itself, with no false fails. Research runs cost $0.0025 on average, and static checks plus three structure journeys took a median of 51 seconds, which makes daily monitoring viable.

Right now anyone can scan a site and leave an email address under the report to hear when monitoring opens.

## Roadmap

### Soft launch

The next step is 200 real scans by invited people, then fixing the top 10 issues they surface. Alongside that, the research checks still open: replays a week after the first runs to prove saved paths hold up, repeatability across 30 sites and a review of 10 reports by five practitioners.

### The user journey

The free scan is the marketing. Every report is a public page that gets shared and compared, so each scan can bring in the next visitor. The journey after that is planned in four steps:

- **Scan:** free, no sign-up, a few minutes
- **Watch:** under every report, "Watch this site". A free account rescans one site weekly, keeps its history, draws a trend chart and tracks one competitor. The account is asked for after the report, never before it
- **Trial:** every new account gets daily runs for 14 days, then drops back to weekly unless it pays. On sign-up the chart has one point. After two weeks of daily runs it shows a real trend, and going back to weekly points is the reason to upgrade
- **Pay:** most people will upgrade when they hit a limit or when the first alert catches a real break

Free accounts keep the trend chart. Paid plans add more frequent runs, more journeys and more sites.

### Daily monitoring

Monitoring is what people will pay for. A release, a new cookie banner or a firewall rule can shut agents out overnight, and a one-off scan won't catch that.

- **Schedules:** daily by default, plus a run on every deploy, with deploy markers from GitHub, Vercel, Netlify and Cloudflare webhooks
- **Agent budgets:** set a floor such as "checkout success at least 80%" and get an alert when it's breached, later failing a CI build
- **Alerts:** email and Slack, with a visual diff of the failing step against the last good run
- **Custom journeys:** written in plain English, each stating what success looks like so code still decides pass or fail
- **Competitors:** a leaderboard against rival sites on the same journeys
- **Fix loop:** every fixed finding is re-tested and the dashboard shows the score change it caused

The replay cache keeps this cheap. A daily rescan of an unchanged site mostly replays saved paths without calling a model.

### Paid plans

The planned tiers, in US dollars to match the market:

- **Free:** one site watched weekly, 3 journeys, 30 days of history
- **Starter ($39 a month):** daily runs, alerts the day a task breaks, every fix with an AI prompt, a year of history
- **Growth ($149 a month):** 5 sites, runs on every deploy, Slack, the API and CI
- **Agency ($399 a month):** 25 sites, client workspaces and white-label reports
- **Enterprise:** hourly runs, single sign-on and custom terms

The funnel targets to test are 20% of scanners creating an account and 5% of accounts paying within 60 days. Both are guesses to check against real numbers.

### Later

Two modules follow once monitoring has paying sites. Agent traffic intelligence uses server-side data to show which agents visit, what they read and whether AI assistants send visitors back. An AI visibility add-on tracks whether ChatGPT, Claude, Gemini and Perplexity mention a brand, tied back to whether agents can then use the site. Developers will also get an MCP server, so a coding agent can list open findings, read the evidence and trigger a re-test without leaving the editor.
