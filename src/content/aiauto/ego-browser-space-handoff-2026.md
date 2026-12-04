---
slug: ego-browser-space-handoff-2026
title: "用 EGO 浏览器让 AI 接着你登录好的账号干活（附两张界面截图）"
tags:
  - ai-tools
  - automation
  - browser-agents
  - ego
summary: "AI 卡在登录墙，根源是它用一个全新浏览器。ego(lite) 的思路是让你先登录好，Agent 直接用你的账号干活。真正要搞懂的只有两个概念：Profile 和 Space——这篇用两张实际界面截图讲清楚。"
date: "2026-12-05"
readTime: 9
author: "Roamer Hu"
---

我用 ego(lite) 跑了一阵子之后，发现真正需要弄明白的东西不多，就两个词：Profile 和 Space。搞懂这两个，剩下的直接交给 Agent 就行，不用去研究什么渲染引擎、DOM 结构。所以这篇不堆原理，就用我自己界面上的两张图，把这两个概念讲明白。

> 说明：ego(lite) 是 Windows 上的 Chromium 浏览器（早期只有 macOS 版，Windows 版后来才出）。界面截图来自我自己的环境，功能以官方最新文档为准。

![EGO 的 Space 面板：六个任务同时在跑，其中一个标着「需要你处理」](/aiauto/ego-space-overview.png)

## Profile：就是一个浏览器账号

把 Profile 理解成一个独立的浏览器账号就行——它有自己的登录状态、Cookie、书签。你在 Chrome 里切换用户，切的就是这个东西。

一个 Profile 可以同时登录很多个网站：工作邮箱、客户后台、项目管理工具都在同一个 Profile 里，不用一个网站建一个。只有当你需要在**同一个网站**上用两个身份（比如公司号和私人号），才需要两个 Profile。

想新建或改名，在地址栏输入 `chrome://profile-picker`，进去点 Add 就行。官方也支持把你现有的 Chrome 配置一次性导进来，导进来后原来登录过的网站还是登录状态。

## Space：Profile 里开出来的干活房间

Space 是任务的工作区。每个任务占一个 Space，Agent 在里面的标签页上操作，不会碰你自己在用的标签页，也不抢你的鼠标。

关键关系是这样的：**一个 Profile 可以开好几个 Space，这些 Space 共享这个 Profile 底层的登录状态**。所以你只要在一个 Profile 里登录过一次，从这个 Profile 开出来的几个 Space 都带着同样的 Cookie，Agent 不用反复登录。

反过来也成立：一个 Agent 可以同时打开不同 Profile 的 Space——比如公司号一个、私人号一个，并行跑，结果按账号分开给你。

![EGO 悬浮控制条：「你正在控制」，旁边是「交给 Agent」和「终止任务」](/aiauto/ego-reddit-handoff.png)

## 卡住了就交给你

图里底部那条控制栏，就是人机接力的地方。Agent 遇到需要你本人的步骤（登录、扫码、验证码），状态会变成「需要你处理」，把控制权交给你。你处理完，点「交给 Agent」，它从你停下的地方继续。觉得不对，点「终止任务」立刻停。

这个切换在官方文档里叫 Take over / Return to agent，操作逻辑一样。

## 怎么用：告诉 Agent 你要做什么

不用装 SDK，也不用配远程调试。装好之后，在你平时用的 Agent 里（Claude Code、Codex 这些）输入 `/ego-browser`，然后直接用大白话说要做什么——比如"用 Brand 和 Personal 两个 Profile 各开一个 Space，去 X 首页挑值得回的帖子，按账号分开给我草稿，别发布"。

Agent 自己会去开 Space、认账号、干活。你要操心的只有两件事：Profile 起个好认的名字，任务说清楚用哪个账号。

## 值不值得用

- 活儿都在登录墙后面 → 值得，这是它最不可替代的地方。
- 同一个网站要管好几个账号 → 值得，Profile 机制正好对上。
- 纯粹抓公开网页 → 不必，普通抓取工具更省事。
- 要服务器上无人值守跑 → 不合适，它需要你在场接力。

---

*功能描述依据 ego(lite) 官方 Product Introduction 与 Multiple Profiles 文档（2026 年 12 月），截图来自作者本人环境，非独立性能评测。工具更新快，使用前请核对官方文档。*
