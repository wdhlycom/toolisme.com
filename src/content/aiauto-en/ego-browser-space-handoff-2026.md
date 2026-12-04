---
slug: ego-browser-space-handoff-2026
title: "Let an AI Agent Use Your Logged-In Browser: EGO Profiles and Spaces Explained"
tags:
  - ai-tools
  - automation
  - browser-agents
  - ego
summary: "Browser agents stall at login walls because they start in a fresh browser. ego(lite) lets the agent use accounts you're already logged into. Only two concepts matter — Profile and Space — explained here with two real screenshots from my own setup."
date: "2026-12-05"
readTime: 9
author: "Roamer Hu"
lang: en
---

After running ego(lite) for a while, I found there are really only two things worth understanding: Profile and Space. Once those click, you just tell the agent what to do — no need to study rendering engines or DOM internals. So I'll skip the theory and use two screenshots from my own browser to explain them.

> Note: ego(lite) is a Chromium browser for Windows (macOS came first; Windows followed later). Screenshots are from my own setup. Check the official docs for current features.

![EGO's Space panel: six tasks running in parallel, one marked "needs your attention"](/aiauto/ego-space-overview.png)

## Profile: think of it as one browser account

A Profile is simply a separate browser account — it keeps its own sign-in state, cookies and bookmarks. It's what you switch between when you change users in Chrome.

One Profile can be signed in to many websites at once: work email, a client dashboard, your project tracker all live in the same Profile. You don't need a new Profile for every site. A second Profile is only needed when you want **two identities on the same site** — say a company account and a personal one.

To create or rename one, type `chrome://profile-picker` in the address bar and click Add. You can also import your existing Chrome profile in one step; sites you were logged into stay logged in.

## Space: a work room opened inside a Profile

A Space is a task workspace. Each task gets its own Space, and the agent works on tabs inside it — it won't touch your own tabs or steal your mouse.

Here's the relationship that matters: **one Profile can open several Spaces, and those Spaces share that Profile's underlying login state**. Log in once in a Profile, and every Space opened from it carries the same cookies — the agent doesn't log in again and again.

The reverse works too: one agent can open Spaces from different Profiles in parallel — a work account and a personal account, for example — and group results by account.

![EGO's control bar: "you are in control", with "Hand to Agent" and "Stop task"](/aiauto/ego-reddit-handoff.png)

## When it needs you, it hands control back

The bar at the bottom of the screenshot is where the handoff happens. When the agent hits a step only you can do — sign-in, a QR scan, a verification code — the status changes to "needs your attention" and control comes back to you. Finish it, click "Hand to Agent", and it continues from where you stopped. If something looks wrong, "Stop task" ends it immediately.

The official docs call this Take over / Return to agent. Same idea.

## How to use it: just tell the agent what you want

No SDK, no remote debugging. Once installed, open the agent you already use (Claude Code, Codex, etc.), type `/ego-browser`, then say what you want in plain language — for example: "Use the Brand and Personal Profiles, one Space each. Open X Home, pick posts worth following up on, draft replies per account, group results by account. Do not publish."

The agent opens the Spaces, identifies the accounts and does the work. Your job is only two things: give Profiles recognisable names, and say clearly which account each task uses.

## When it's worth it

- Work sits behind logins → worth it. That's what this design does best.
- You manage several accounts on the same site → worth it. That's exactly what Profiles are for.
- Just scraping public pages → not worth it. A simple scraper is cheaper.
- Needs unattended server running → wrong tool. It assumes you're nearby to take over.

---

*Feature descriptions based on ego(lite)'s official Product Introduction and Multiple Profiles docs (December 2026). Screenshots are from the author's own setup — not an independent performance review. Check official documentation before use.*
