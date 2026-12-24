---
title: "Approve Claude Code Prompts From Your Phone | N&D Co."
description: "Anthropic's Remote Control answers Claude Code from the Claude app. A PermissionRequest hook can also send prompts to an Android phone, with no relay."
url: "https://ndcompany.in/blogs/approve-claude-code-from-phone"
type: "BlogPosting"
author: "Nakshatra Ranjan Saha"
published: "2026-12-25T00:00:00+05:30"
modified: "2026-12-25T00:00:00+05:30"
image: "https://ndcompany.in/assets/blog/approve-claude-code-from-phone-16x9.png"
---

[Business](https://ndcompany.in/blogs/topic/business) · Guide

# How to approve Claude Code prompts from your phone

A PermissionRequest hook is the Claude Code feature that lets a program answer permission prompts for you. How Anthropic's Remote Control works, and how a hook sends those prompts to an Android phone with no cloud relay.

By [Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha), Founder, CEO & Managing Director

Published 25 December 2026

7 min read

![Illustration of a dark terminal window with an orange framed permission prompt and a clock, linked by a dotted line to a phone showing the prompt with tick and cross buttons above a teal shield](data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201600%20900'%3e%3cpath%20d='M60%20820h1480'%20stroke='%23e6e6e6'%20stroke-width='4'%20fill='none'/%3e%3crect%20x='100'%20y='140'%20width='820'%20height='560'%20rx='22'%20fill='%232f2e41'/%3e%3crect%20x='100'%20y='140'%20width='820'%20height='60'%20rx='22'%20fill='%233f3d56'/%3e%3cg%20fill='%23cccccc'%3e%3ccircle%20cx='150'%20cy='170'%20r='10'/%3e%3ccircle%20cx='185'%20cy='170'%20r='10'/%3e%3ccircle%20cx='220'%20cy='170'%20r='10'/%3e%3c/g%3e%3cpath%20d='M150%20260l26%2018-26%2018'%20stroke='%23d97757'%20stroke-width='8'%20fill='none'%20stroke-linecap='round'/%3e%3cg%20fill='%23cccccc'%3e%3crect%20x='200'%20y='268'%20width='340'%20height='18'%20rx='9'/%3e%3crect%20x='150'%20y='320'%20width='460'%20height='18'%20rx='9'/%3e%3crect%20x='150'%20y='360'%20width='380'%20height='18'%20rx='9'/%3e%3c/g%3e%3crect%20x='150'%20y='420'%20width='600'%20height='190'%20rx='16'%20fill='none'%20stroke='%23d97757'%20stroke-width='6'/%3e%3crect%20x='185'%20y='455'%20width='320'%20height='22'%20rx='11'%20fill='%23d97757'/%3e%3cg%20fill='%23cccccc'%3e%3crect%20x='185'%20y='500'%20width='420'%20height='16'%20rx='8'/%3e%3crect%20x='185'%20y='540'%20width='140'%20height='34'%20rx='17'/%3e%3crect%20x='345'%20y='540'%20width='140'%20height='34'%20rx='17'/%3e%3c/g%3e%3ccircle%20cx='835'%20cy='535'%20r='35'%20fill='%23ffffff'/%3e%3cpath%20d='M835%20515v24l14%2010'%20stroke='%23333446'%20stroke-width='7'%20fill='none'%20stroke-linecap='round'/%3e%3cpath%20d='M940%20420h170'%20stroke='%23cccccc'%20stroke-width='8'%20stroke-dasharray='4%2022'%20stroke-linecap='round'/%3e%3crect%20x='1130'%20y='130'%20width='320'%20height='650'%20rx='42'%20fill='%23090814'/%3e%3crect%20x='1150'%20y='160'%20width='280'%20height='590'%20rx='24'%20fill='%23ffffff'/%3e%3ccircle%20cx='1195'%20cy='215'%20r='20'%20fill='%23d97757'/%3e%3crect%20x='1230'%20y='206'%20width='150'%20height='18'%20rx='9'%20fill='%23e4e4e4'/%3e%3crect%20x='1170'%20y='270'%20width='240'%20height='300'%20rx='18'%20fill='%23f2f2f2'/%3e%3crect%20x='1190'%20y='295'%20width='200'%20height='60'%20rx='10'%20fill='%232f2e41'/%3e%3crect%20x='1208'%20y='318'%20width='130'%20height='14'%20rx='7'%20fill='%23ffffff'/%3e%3cg%20fill='%23cccccc'%3e%3crect%20x='1190'%20y='378'%20width='190'%20height='16'%20rx='8'/%3e%3crect%20x='1190'%20y='408'%20width='140'%20height='16'%20rx='8'/%3e%3c/g%3e%3crect%20x='1190'%20y='480'%20width='95'%20height='60'%20rx='30'%20fill='%23333446'/%3e%3cpath%20d='M1218%20510l14%2013%2024-26'%20stroke='%23ffffff'%20stroke-width='8'%20fill='none'%20stroke-linecap='round'/%3e%3crect%20x='1295'%20y='480'%20width='95'%20height='60'%20rx='30'%20fill='%23ffffff'%20stroke='%23333446'%20stroke-width='5'/%3e%3cpath%20d='M1327%20496l30%2028m0-28l-30%2028'%20stroke='%23333446'%20stroke-width='8'%20stroke-linecap='round'/%3e%3cpath%20d='M1290%20600l70%2026v50c0%2040-30%2066-70%2080-40-14-70-40-70-80v-50z'%20fill='%232a9d8f'/%3e%3cpath%20d='M1260%20676l22%2020%2040-42'%20stroke='%23ffffff'%20stroke-width='10'%20fill='none'%20stroke-linecap='round'/%3e%3c/svg%3e)

You can approve Claude Code permission prompts from your phone in two ways. Anthropic's own [Remote Control](https://code.claude.com/docs/en/remote-control) connects the Claude app on iOS or Android to a Claude Code session on your computer, on Pro, Max, Ultra, Team and Enterprise plans. The other way is a PermissionRequest hook, a documented Claude Code feature, that hands each prompt to a program on your own PC, which passes it to your phone. [CHERNOBYL](https://ndcompany.in/open-source/chernobyl), our free Android app, works the second way and shows Claude Code next to Codex, OpenCode and Antigravity on one screen. This guide explains both, from Anthropic's docs read on 1 December 2026 and our own tests.

Key takeaways

- Anthropic's Remote Control works on Pro, Max, Ultra, Team and Enterprise plans; according to [its docs](https://code.claude.com/docs/en/remote-control), API keys are not supported.
- With Remote Control connected, [Anthropic's docs](https://code.claude.com/docs/en/remote-control) say the session transcript is stored on Anthropic's servers.
- A PermissionRequest hook runs the moment Claude Code is about to ask you, and can allow or deny for you.
- CHERNOBYL's hook waits 120 seconds for the phone; with no answer, or no phone connected, the PC asks as usual.
- We verified the hook round trip live with Claude Code 2.1.322, at a cost of $0.0062 in model use.

## What is Claude Code Remote Control?

Claude Code Remote Control is Anthropic's feature for continuing a local Claude Code session from a phone, tablet or browser. You start it with claude --remote-control or the /remote-control command, then open the session from claude.ai/code or the Claude app, where a computer icon with a green dot marks it online. According to [Anthropic's Remote Control documentation](https://code.claude.com/docs/en/remote-control), it needs one of the paid plans named above, and on Team and Enterprise an Owner must switch it on first. Anthropic describes it like this:

> "Remote Control connects claude.ai/code or the Claude app for iOS and Android to a Claude Code session running on your machine."
>
> Claude Code documentation, [Continue local sessions from any device with Remote Control](https://code.claude.com/docs/en/remote-control)

Permission prompts are part of it. In /config, the setting Push when actions required sends a phone notification for permission prompts and questions, and the docs say forwarded permission prompts stay open until you answer them. The same page explains the traffic: your machine makes outbound HTTPS requests only, opens no inbound ports, and the Anthropic API routes messages between the phone and the session. In addition, the transcript is stored on Anthropic's servers for as long as Remote Control is connected. If you already pay for a Claude plan and use one agent, this is the simplest option.

## What is a PermissionRequest hook?

A PermissionRequest hook is a command that Claude Code runs whenever it is about to show you a permission dialog. Hooks are configured in your settings.json file, and the hook can answer allow or deny on your behalf, or stay silent and let the normal dialog decide. According to [Anthropic's hooks reference](https://code.claude.com/docs/en/hooks), the event fires only when a prompt is coming, unlike PreToolUse, which runs before every tool call. The reference puts it plainly:

> "Runs when Claude Code is about to ask you for permission to use a tool."
>
> Claude Code documentation, [Hooks reference, PermissionRequest](https://code.claude.com/docs/en/hooks)

For example, a hook that returns a decision with the behavior allow grants the permission, and a deny can carry a message that tells Claude why. A phone tool needs nothing more: it catches the prompt, asks a person and returns the answer, and the program in the middle decides where your prompts travel.

## How CHERNOBYL sends Claude Code prompts to an Android phone

CHERNOBYL is a free, GPL-3.0 Android app with a Windows companion, released on 22 November 2026 and built by our founder. It is independent and not made by or affiliated with Anthropic. Its companion installs one PermissionRequest hook in your user settings.json, which hands each prompt to the companion on the same PC, which sends it to your paired phone. The phone shows the exact command and folder with Allow once and Deny. Specifically, if the phone does not answer within 120 seconds, or no phone is connected, the hook steps aside and the PC asks as usual, so a forgotten phone never blocks a session.

Three things differ from a cloud option. There is no CHERNOBYL account or server, so the prompts go from your PC to your phone and nowhere else. The phone also lists sessions started in a terminal or VS Code, follows them live and can fork one to continue it on the phone. Finally, the same screen holds Codex, OpenCode and Antigravity sessions, which our [guide to controlling Antigravity from your phone](https://ndcompany.in/blogs/antigravity-remote-control-phone) covers. Claude Code itself still sends your prompts to Anthropic, as it does at the desk.

*A Claude Code approval on the phone, its extra options, and the plan as the session runs. Demo data on an Android 15 emulator, marked Simulation.*

## Hook approvals vs sessions started on the phone

CHERNOBYL handles Claude Code in two ways, and the main difference is who started the session. A session you start from the phone runs under the companion, and its prompts arrive inside the conversation with the full set of options, such as a rule saved to the project or a deny with a reason. A session started in a terminal or VS Code is reached through the hook, and the phone offers only allow once or deny. Questions and plan approvals of those PC sessions stay on the PC. As a result, the hook is a safety net for work you began at the desk, and a phone-started session is the better fit for a task you begin away from it.

## Our methodology

We verified the hook end to end on 12 November 2026 with Claude Code 2.1.322 on Windows, using the Haiku model. A headless claude -p run in a temporary folder, with the hook installed from a settings file, asked to write a file; the hook reached the companion, a connected client allowed it, and hello.txt was written. The model use cost $0.0062. Sessions driven from the phone were checked live with Claude Code 2.1.310, and the release app was tested on an Android 15 emulator against a real companion. We also read Anthropic's Remote Control and hooks pages on 1 December 2026 for every statement about Claude Code itself.

### Limitations of this test

One behaviour is assumed, not verified. In an interactive terminal or VS Code session, we expect Claude Code to show its own dialog as the hook waits and to cancel the hook when you answer on the PC, because the docs say whichever side decides first applies; a headless test cannot exercise that. The app has also been tested on emulators, not a physical phone, and no independent security assessment has been done. We did not test Anthropic's Remote Control ourselves; what this post says about it comes from Anthropic's docs. Nevertheless, both routes use documented Claude Code features.

## How to set it up step by step

Setup needs no commands. It works with Windows 10 or 11 and Android 7.0 or later, and it starts from the [CHERNOBYL releases page on GitHub](https://github.com/NDcompany/Chernobyl/releases). Sign in to Claude Code once in a terminal first, because the companion uses that sign-in and never copies it:

1. Download CHERNOBYL-Setup.exe, the phone app's APK and SHA256SUMS.txt, and check the hashes.
2. Open CHERNOBYL-Setup.exe on the PC and press Add a folder for each project. Tick "When Claude Code on this PC asks for permission, ask my phone too", then press Continue. That installs the hook, after backing up settings.json to settings.json.chernobyl-backup.
3. Install the APK on the phone and open it. Tap Connect your computer, then Scan the code, and point the camera at the code on the PC. Keep that code to yourself, because whoever scans it can control your agents.
4. Start Claude Code in a terminal as usual. The next permission prompt also appears on the phone.

Windows may warn you the first time, because the file is not signed with a paid certificate yet. After you check its hash, choose More info and Run anyway. If you prefer the command line, or use OpenCode too, the [setup script's guide](https://github.com/NDcompany/Chernobyl/wiki/Set-up-with-the-script) covers the same steps.

The installer adds exactly one entry, keeps every other key and hook, and refuses a settings file it cannot read instead of rewriting it. To undo it, run the companion with --uninstall-hooks, which removes only that entry. Treat approvals like any access you hand out: our [agency access guide](https://ndcompany.in/blogs/agency-access-guide) argues for the lowest role that does the job, and a once-only Allow is that rule for an agent. If you need a phone tool like this built for your own team, see our [mobile app development](https://ndcompany.in/services/mobile-app-development) and [software development](https://ndcompany.in/services/software-development) services.

## Questions people ask

### Can I approve Claude Code from the Claude app?

Yes, through Remote Control on a Pro, Max, Ultra, Team or Enterprise plan. According to [Anthropic's docs](https://code.claude.com/docs/en/remote-control), a push can arrive for permission prompts once you enable Push when actions required in /config.

### Does Remote Control work with an API key?

No. [Anthropic's Remote Control page](https://code.claude.com/docs/en/remote-control) says API keys are not supported. A PermissionRequest hook works with any sign-in, because it runs inside Claude Code on your own machine.

### What happens if I do not answer on my phone?

With CHERNOBYL's hook, the PC asks as usual after 120 seconds, or at once when no phone is connected. You can shorten the wait when you install the hook.

### Can I always allow a command from the phone?

For sessions started on the phone, yes: the options include a rule saved to the project. For terminal and VS Code sessions reached through the hook, the phone offers allow once or deny only.

### How do I remove the hook?

Run the companion with --uninstall-hooks. It removes only CHERNOBYL's entry, and the backup it made at install time stays beside your settings.json if you want the old file back.

- [AI coding agents](https://ndcompany.in/tags#ai-coding-agents)
- [Claude Code](https://ndcompany.in/tags#claude-code)

## Share this post

- [Share on X](https://twitter.com/intent/tweet?text=How%20to%20approve%20Claude%20Code%20prompts%20from%20your%20phone&url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone&via=NDCoofficial)
- [Share on Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone)
- [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone)
- [Share on WhatsApp](https://wa.me/?text=How%20to%20approve%20Claude%20Code%20prompts%20from%20your%20phone%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone)
- [Share on Telegram](https://t.me/share/url?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone&text=How%20to%20approve%20Claude%20Code%20prompts%20from%20your%20phone)
- [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone&title=How%20to%20approve%20Claude%20Code%20prompts%20from%20your%20phone)
- [Share on Threads](https://www.threads.net/intent/post?text=How%20to%20approve%20Claude%20Code%20prompts%20from%20your%20phone%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone)
- [Share on Bluesky](https://bsky.app/intent/compose?text=How%20to%20approve%20Claude%20Code%20prompts%20from%20your%20phone%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone)
- [Share on Pinterest](https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone&media=https%3A%2F%2Fndcompany.in%2Fassets%2Fblog%2Fapprove-claude-code-from-phone-16x9.png&description=How%20to%20approve%20Claude%20Code%20prompts%20from%20your%20phone)
- [Share by email](mailto:?subject=How%20to%20approve%20Claude%20Code%20prompts%20from%20your%20phone&body=Anthropic%27s%20Remote%20Control%20answers%20Claude%20Code%20from%20the%20Claude%20app.%20A%20PermissionRequest%20hook%20can%20also%20send%20prompts%20to%20an%20Android%20phone%2C%20with%20no%20relay.%0A%0Ahttps%3A%2F%2Fndcompany.in%2Fblogs%2Fapprove-claude-code-from-phone)

![Nakshatra Ranjan Saha, founder of N&D Co.](https://ndcompany.in/assets/images/team/nakshatra-ranjan-saha-head-112.webp)

[Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha)

Founder, CEO & Managing Director of N&D Co., a brand and growth agency in Barrackpore, Kolkata. Nakshatra has more than 5 years of freelance experience in code and writing, since January 2021, has worked in SEO since July 2025 and writes our guides on SEO, websites and branding.

Our monthly newsletter

One email a month: our newest study, new guides and free tools. Unsubscribe any time.

## Keep reading

Business

Guide · 14 Dec 2026

### [How to control Google Antigravity from your phone](https://ndcompany.in/blogs/antigravity-remote-control-phone)

Antigravity Remote Control is the Google feature, added on 20 August 2026, that opens your desktop sessions in a phone browser. How to turn it on, and how to drive agy from Android through a local companion with no account.

Read the guide

Business

Guide · 24 Nov 2026

### [How much does app development cost in India? A guide for US and UK buyers](https://ndcompany.in/blogs/app-development-cost-india)

App development cost in India is the build price plus the running costs after launch. Our starting prices, what 22 Indian agencies publish, official US and UK developer pay, and the store fees, backend, SMS, maps, commissions and yearly updates.

Read the guide

Business

Guide · 11 Nov 2026

### [NDAs, IP and ownership when you outsource to an agency](https://ndcompany.in/blogs/outsourcing-nda-ip-ownership)

An IP assignment is the signed document that makes outsourced code yours; paying the agency does not. What US, UK and Indian law say about ownership, the five-year default in India, what an NDA covers and a checklist to sign before work starts.

Read the guide

[More on Business](https://ndcompany.in/blogs/topic/business)

## How we can help

If you would rather have this handled for you, these are the services that cover it.

![Expo logo](https://ndcompany.in/assets/brands/expo.svg)

![Firebase logo](https://ndcompany.in/assets/brands/firebase.svg)

![Android logo](https://ndcompany.in/assets/brands/android.svg)

### [Mobile App Development](https://ndcompany.in/services/mobile-app-development)

Android and iOS apps for restaurants, shops and other businesses, built once and published on both stores.

Learn more

![React logo](https://ndcompany.in/assets/brands/react.svg)

![Node.js logo](https://ndcompany.in/assets/brands/nodejs.svg)

![TypeScript logo](https://ndcompany.in/assets/brands/typescript.svg)

### [Software Development](https://ndcompany.in/services/software-development)

Custom web applications, CRMs and internal tools for the way your business runs.

Learn more

## Have a question about your own business?

Send a few lines about your business and what you are trying to fix. We will reply with questions or a quote.

[Get started](https://ndcompany.in/#contact)

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://ndcompany.in/blogs/approve-claude-code-from-phone#article",
      "headline": "How to approve Claude Code prompts from your phone",
      "description": "Anthropic's Remote Control answers Claude Code from the Claude app. A PermissionRequest hook can also send prompts to an Android phone, with no relay.",
      "image": [
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/approve-claude-code-from-phone-16x9.png",
          "width": 1200,
          "height": 675
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/approve-claude-code-from-phone-4x3.png",
          "width": 1200,
          "height": 900
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/approve-claude-code-from-phone-1x1.png",
          "width": 1200,
          "height": 1200
        }
      ],
      "datePublished": "2026-12-25T00:00:00+05:30",
      "dateModified": "2026-12-25T00:00:00+05:30",
      "author": {
        "@type": "Person",
        "@id": "https://ndcompany.in/#founder",
        "name": "Nakshatra Ranjan Saha",
        "jobTitle": "Founder, CEO & Managing Director",
        "url": "https://ndcompany.in/team/nakshatra-ranjan-saha",
        "sameAs": [
          "https://www.linkedin.com/in/nakshatra-ranjan-saha-93a31b262/",
          "https://github.com/OCEANOFANYTHING",
          "https://x.com/oceanofanything",
          "https://www.instagram.com/oceanofanything/",
          "https://www.facebook.com/nakshatra.ranjan.saha",
          "https://dev.to/oceanofanythingofficial",
          "https://buddymite.in/team/nakshatra-ranjan-saha/",
          "https://orcid.org/0009-0005-1033-3823"
        ]
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "mainEntityOfPage": {
        "@id": "https://ndcompany.in/blogs/approve-claude-code-from-phone#webpage"
      },
      "isPartOf": {
        "@id": "https://ndcompany.in/blogs#blog"
      },
      "articleSection": "Business",
      "keywords": "AI coding agents, Claude Code",
      "genre": "Guide",
      "wordCount": 1630,
      "inLanguage": "en-IN",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".blog-post-hero h1",
          ".svc-lead"
        ]
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://ndcompany.in/blogs/approve-claude-code-from-phone#webpage",
      "url": "https://ndcompany.in/blogs/approve-claude-code-from-phone",
      "name": "Approve Claude Code Prompts From Your Phone | N&D Co.",
      "description": "Anthropic's Remote Control answers Claude Code from the Claude app. A PermissionRequest hook can also send prompts to an Android phone, with no relay.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/blogs/approve-claude-code-from-phone#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/blog/approve-claude-code-from-phone-16x9.png",
        "width": 1200,
        "height": 675
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Blog",
      "@id": "https://ndcompany.in/blogs#blog",
      "url": "https://ndcompany.in/blogs",
      "name": "N&D Co. Blogs",
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ndcompany.in/blogs/approve-claude-code-from-phone#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://ndcompany.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blogs",
          "item": "https://ndcompany.in/blogs"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Business",
          "item": "https://ndcompany.in/blogs/topic/business"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Approve Claude Code from your phone"
        }
      ]
    }
  ]
}
```
