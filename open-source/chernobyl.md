---
title: "CHERNOBYL: control AI agents from your phone | N&D Co."
description: "CHERNOBYL is a free, open-source Android app to follow, steer and approve Claude Code, Codex, Antigravity and five more AI agents on your PC. No cloud server."
url: "https://ndcompany.in/open-source/chernobyl"
type: "SoftwareSourceCode"
modified: "2026-12-26"
image: "https://ndcompany.in/assets/open-source/chernobyl-16x9.png"
---

![CHERNOBYL logo: a white rounded tile with a black mark of circuit lines meeting at a dot](https://ndcompany.in/assets/images/open-source/chernobyl-icon.webp)

Open source · TypeScript and Rust

# CHERNOBYL: control the AI agents on your PC from your phone

A free Android app to follow, steer and approve the AI agents on your PC, from Claude Code and Codex to Antigravity and Goose. It is encrypted end to end, with no cloud server and no account.

Updated 26 December 2026

- **Built by:** [Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha)
- **Language:** TypeScript and Rust
- **Licence:** GPL-3.0
- **Version:** v0.5.0, released on 26 December 2026
- **Phone:** Android 7.0 or later, plus a separate app for Android 4.4 tablets
- **Computer:** Windows 10 or 11
- **Price:** Free, with no paid version

[Download CHERNOBYL](https://github.com/NDcompany/Chernobyl/releases/latest)[CHERNOBYL on GitHub](https://github.com/NDcompany/Chernobyl)[CHERNOBYL documentation](https://github.com/NDcompany/Chernobyl/wiki)

## Overview

CHERNOBYL is a free, open-source Android app that lets you follow and control the AI coding agents running on your Windows PC. You see what each agent is doing, allow or deny the commands it wants to run, write to it and start new tasks, whether you are in the next room or in another city. It works with eight agents: Claude Code, Codex, Google Antigravity, OpenCode, Hermes, Goose, GitHub Copilot CLI and Crush.

The phone talks to a small program on your own computer. There is no CHERNOBYL server, no account and no paid version, and everything between phone and PC is encrypted end to end. You install one Windows app, scan one code with the phone, and you are connected.

Our founder, Nakshatra Ranjan Saha, started it in October 2026 and uses it at work every day. This page also tells how it was built: which versions there have been, what broke once it was in real use, and how each fault was fixed.

## Links, versions and releases

**CHERNOBYL: website, code, versions and releases**

| Item | Details |
| --- | --- |
| Source code | [The CHERNOBYL repository on GitHub](https://github.com/NDcompany/Chernobyl) |
| Documentation | [The CHERNOBYL documentation](https://github.com/NDcompany/Chernobyl/wiki) |
| Current version | v0.5.0, released on 26 December 2026: [release notes for v0.5.0](https://github.com/NDcompany/Chernobyl/releases/tag/v0.5.0) |
| All releases | [Every CHERNOBYL release on GitHub](https://github.com/NDcompany/Chernobyl/releases) |
| Commit history | [Every CHERNOBYL commit on GitHub](https://github.com/NDcompany/Chernobyl/commits/main), from the first on 21 October 2026 |
| Contribute | [Starter tasks for CHERNOBYL](https://github.com/NDcompany/Chernobyl/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) and [the CHERNOBYL contributing guide](https://github.com/NDcompany/Chernobyl/blob/main/CONTRIBUTING.md) |
| Licence | [The GPL-3.0 licence](https://github.com/NDcompany/Chernobyl/blob/main/LICENSE) |

## Download CHERNOBYL

Every build is on [the CHERNOBYL releases page](https://github.com/NDcompany/Chernobyl/releases) on GitHub. These buttons download version 0.5.0 straight from there. Most people need the first two:

- [Windows app: CHERNOBYL-Setup.exe, Windows 10 or 11, 12.5 MB](https://github.com/NDcompany/Chernobyl/releases/download/v0.5.0/CHERNOBYL-Setup.exe)
- [Android app: chernobyl-0.5.0-android.apk, Android 7.0 or later, 93 MB](https://github.com/NDcompany/Chernobyl/releases/download/v0.5.0/chernobyl-0.5.0-android.apk)
- [Android 4.4 tablet app: chernobyl-kitkat-0.5.0-android4.4.apk, 350 KB](https://github.com/NDcompany/Chernobyl/releases/download/v0.5.0/chernobyl-kitkat-0.5.0-android4.4.apk)
- [Companion on its own: chernobyl-companion-0.5.0-windows-x64.exe, for the setup script](https://github.com/NDcompany/Chernobyl/releases/download/v0.5.0/chernobyl-companion-0.5.0-windows-x64.exe)
- [Checksums: SHA256SUMS.txt, to check a download](https://github.com/NDcompany/Chernobyl/releases/download/v0.5.0/SHA256SUMS.txt)

The Windows app is not signed with a paid certificate yet, so Windows warns before the first run. Compare the file with SHA256SUMS.txt, then choose More info and Run anyway. The setup steps are in How to install CHERNOBYL, further down.

## What problem does CHERNOBYL solve?

AI coding agents work for minutes at a time, then stop and ask before they run a command or change a file. If you are away from the desk, the work waits until you come back. Approving everything in advance ends the waiting, but then nobody checks what the agent runs.

The usual way to reach a desktop from a phone is a cloud relay: the app and the computer both connect to someone else's server. For coding agents, your prompts, your code and every approval pass through it. In CHERNOBYL the phone talks to a program on your own PC, and we run no server at all, not even one that introduces the two to each other.

## Which AI agents can you control from the phone?

Eight. The Windows app finds the ones installed on your computer and you tick those you want on the phone. Each agent keeps its own sign-in and its own plan or model; CHERNOBYL never copies either.

**What you can do with each AI agent from the phone, version 0.5.0**

| Agent | Start tasks | Allow or deny | Good to know |
| --- | --- | --- | --- |
| Claude Code | Yes | Yes | Sessions open in a terminal or VS Code show on the phone too, with their sub-agents and tasks |
| Codex | Yes | Yes | Lists the threads of your allowed folders, the Codex app's included |
| Google Antigravity | Yes | Yes, once each time | Uses the agy command line and its own session history |
| OpenCode | Yes | Yes | Connects to an OpenCode server you run; set up with the script |
| Hermes | Yes | Yes, after one setting | Runs most commands without asking until you change one setting |
| Goose | Yes | Yes, once each time | Runs in its approve mode |
| GitHub Copilot CLI | Yes | Yes, once each time | Asks for commands and edits |
| Crush | Yes | Yes, once each time | Skips the question for a short list of read-only commands |

*The Agents tab with all eight agents set up on a test computer.*

Take care with Hermes. By default a model decides whether a command is safe, and in our test it approved deleting a folder without asking. To be asked every time, run this once on the computer:

```bash
hermes config set approvals.tools.terminal ask
```

We do not change another program's settings for you, so the app shows this command when you choose Hermes. OpenClaw is not supported yet: it needs a service of its own set up first.

## What can you do from the phone?

*Home: everything that waits for you, from every agent on the computer.*

*A request inside the conversation, with the exact command.*

*A file change shows the lines before you allow it.*

*The session menu, with Allow everything on for this session only.*

### Follow and steer a session

- Read the conversation as it happens, with the commands, their output and the changes to files.
- Write to Claude Code, Codex or Antigravity while it is still working. For a session you started at the computer, the message waits until that turn ends. The other agents take the next message when they are done.
- Say a message instead of typing it, send a photo to agents that read pictures, change the model or stop the run.
- Start a task: choose an agent and one of the folders you allowed, then describe the job.
- See how much of your Claude Code, Codex and Antigravity limits is used and when they start again.

### Allow or deny what an agent asks

- A request shows the exact command, its folder and its risk. Any command counts as high risk, whatever the agent calls it.
- For work you trust, allow everything in one session. It is off until you turn it on, covers that session only, and questions and plans still come to you.
- Every answer is kept in a history on the phone, with the phone that gave it.
- If no phone answers within two minutes, a Claude Code session at the computer asks there as usual.

### Files, git and a terminal

- Browse a project folder read-only, with known kinds of secrets hidden.
- Read git changes, stage, commit, pull and push the current branch. A push is never forced.
- Run one command line at a time, if you switch the terminal on with the setup script. It is off by default.

*A finished run, with the command and its output.*

*What changed in a file, before you commit it.*

*One command in the terminal, with its output and exit code.*

You can look around first. The demo in the app shows made-up agents and sessions, is marked Demo at the top, and needs no computer.

## Can you use several phones and computers together?

Yes. One phone can hold several computers, and one computer can serve several phones and tablets at the same time.

- Two people, or one person with two devices, can work in the same session or in different ones. When one phone answers a request, the alert disappears from the others.
- The computer lists each phone by its model or by the name you give it, and you can remove one there at any time.
- Your name and picture are the same on every phone and in the Windows app.
- With several computers, one is on screen at a time and its name is at the top. Lists, messages and answers belong to that computer, so an answer cannot go to the wrong one.

*Decided requests say which device answered.*

*Two computers, both connected. Tap Show to change to the other.*

### An old Android 4.4 tablet as an agent screen

The main app needs Android 7.0. For older tablets there is a second app, written in plain Java, of 350 KB. It pairs and encrypts exactly like the main one, byte for byte, and brings its own encryption code and certificates because Android 4.4 lacks them. Version 0.5.0 gave it most of what the main app can do, voice typing and sub-agents included. It needs the script setup and the same Wi-Fi as the computer, or a tunnel you run.

*The tablet app: the sessions on the left, the open one with its request on the right.*

*Requests on the tablet, with the ones already decided below.*

## How does CHERNOBYL work?

1. The Windows app installs the companion, a small program that starts with Windows and comes back by itself after a crash. You choose the folders the agents may work in.
2. It shows a QR code that works once and expires after five minutes. The code carries a key made for that one phone.
3. Phone and PC prove to each other that they hold the key. From then on every message is encrypted and numbered, so a copied or altered message is refused.
4. The companion starts your agents in the allowed folders and passes their output and questions to the phone.
5. Your answer goes back to the companion, which checks it before the agent continues. The PC enforces every decision, not the phone.

### How does the phone reach the PC away from home?

On the same Wi-Fi the two talk directly. For everywhere else there is a switch in the Windows app, Use it away from home. Phone and PC then meet over the Tor network and, where their networks allow it, move to a direct connection. It is free, needs no account and no change to your router. In our test between a home line and another network, a message took about 42 ms on the direct connection, against 370 to 750 ms over Tor. Networks that block Tor still need a VPN such as Tailscale or a tunnel such as ngrok.

## Privacy and security

CHERNOBYL moves your data only between your PC and your paired phones. We receive nothing: the app has no analytics and sends no crash reports. The agents still send your prompts to their own providers, as they do at the desk.

- Conversations are held in memory, not saved by CHERNOBYL, and known kinds of secrets are masked before they reach the phone.
- Allowing a folder means trusting it: an agent started there loads that project's own settings and tools. Drive roots and your user folder are refused.
- With Use it away from home on, phone and PC each ask a public server for their own internet address: Cloudflare's, or Google's if that does not answer. Those servers see the address and nothing else.
- Voice typing uses the phone's own speech service, which may send the sound to its maker. The app says so before the first time.
- Everyone who holds a paired phone can approve commands on your computer. If you lose one, remove it in the Windows app; its connection closes at once.

[The privacy document](https://github.com/NDcompany/Chernobyl/blob/main/docs/PRIVACY.md) lists everything the companion stores, where and for how long.

## How CHERNOBYL was built, version by version

The first commit is from 21 October 2026. The first public version came a month later, on 22 November, after tests on emulators only. On 24 December our founder began using it for real work and sent back 13 points and 3 bugs from the first day alone. Most of what changed since version 0.3.0 comes from that use.

**CHERNOBYL versions and what each one changed**

| Version | Date in 2026 | What changed |
| --- | --- | --- |
| 0.1.0 | 22 Nov | First public version: Claude Code, Codex, OpenCode and Antigravity, a PowerShell setup, an Android 4.4 app |
| 0.1.1 and 0.1.2 | 22 and 24 Nov | A folder check that Windows short names could get past, and an access token the phone lost while pairing |
| 0.1.3 | 23 Dec | Pairing became one scan, and the phone stopped waiting on addresses that do not answer |
| 0.2.0 | 24 Dec | A Windows app in place of the script |
| 0.3.0 | 24 Dec | Messages reach the right session, far fewer approval requests, access from anywhere over Tor |
| 0.3.1 | 25 Dec | More room for the conversation, and allow everything for one session |
| 0.3.2 | 25 Dec | Accounts and limits, voice typing, and a fix for letters missing on Android 15 |
| 0.4.0 | 25 Dec | Several computers on one phone, the direct connection, sub-agents and tasks |
| 0.5.0 | 26 Dec | Four more agents, several phones on one computer, the Android 4.4 app brought up to date |

These faults changed the app the most. The release notes and decision records in the repository describe them in more detail.

### Messages went into a copy of the session

On the first real day, a message typed on the phone for a Claude Code session that was busy on the PC went into a copy of that session. The session on the PC never saw it. The copy had also fallen back to the strictest permission mode: it asked for 110 approvals where the PC had asked for two or three. Since 0.3.0 the message waits for the turn to end and goes into the same session, in the permission mode it has at the computer.

### Two minutes of silence on mobile data

Away from home, the phone first tried the PC's home Wi-Fi address and could wait more than two minutes for an answer that would never come. Each address now gets three seconds before the next one is tried. On the emulator, reconnecting past a dead address went from over 120 seconds to 13.

### Reaching the PC without a server of ours

Every easy way to reach a home computer needed an account, router settings or a relay. We did not want a relay, because then we could see who connects to whom. Tor solved that for free, but half a second per message is tiring in a chat. So since 0.4.0 phone and PC use Tor only to find each other, and then talk directly. The first attempts failed on a home line behind three routers, which shut out the phone if its first packets arrived too early. The PC now sends first, with packets that travel just far enough to open its own routers.

### Letters missing at the end of words

On Android 15 the last letters of some lines were cut off. Android had changed how it measures the width of text. One setting in the app's text style turned that off, in 0.3.2.

### A command shown as low risk

While adding Goose and Crush for 0.5.0 we saw that one calls a shell command "other" and the other leaves the kind out, so the phone showed commands as low risk. The companion now looks at what the request would do instead of what the agent calls it.

### Finished, before it had begun

With two phones connected, a new session could announce that it had finished while it was still waiting for its first answer. It now has a state of its own until its first task begins.

## How is CHERNOBYL tested, and what is not proven yet?

Every change runs through the test suites on GitHub before it can be merged. On 25 December 2026 that was 618 tests of the companion, 264 of the phone app and the shared code, and separate suites for the tablet app, the Tor connection and the setup script, with none failing. They check the encryption against published answers, make phone and PC read the same sample messages, and attack the connection with altered and repeated ones.

- Before a release, the app runs on an Android emulator against a real companion and real agents: pairing, answering requests, restarts, a lost network and removing a phone.
- A 24-hour run of the companion under load passed on 24 October 2026.
- An adversarial review by AI agents found 22 faults before the first public version. All were fixed.
- Every file of a release is built and signed by GitHub Actions, and GitHub can confirm which source it was built from.

**What CHERNOBYL is built with**

| Part | Built with |
| --- | --- |
| Phone app | React Native 0.88 and Expo SDK 58, in TypeScript |
| Companion on the PC | Rust, with its standard library only: one program with no outside packages |
| Connection away from home | Arti, the Tor Project's Rust version of Tor, and QUIC for the direct connection |
| Windows app | C# on the .NET Framework that Windows already has |
| Android 4.4 app | Plain Java, with ZXing to read QR codes as its one outside library |

Our founder designed and built it, using AI coding assistants for some of the work.

### Known limits

- It is in daily use on our founder's own phone and tested on emulators. Other phone makers' battery settings may still stop it in the background.
- The direct connection has not been tested on a mobile network yet. Where it does not open, everything stays on Tor.
- No independent security assessment has been done. Our own tests and reviews are not a substitute for one.
- It runs with Windows only. There is no iPhone app and no companion for Mac or Linux.
- Notifications come from the app itself, not from a push service, so nothing arrives while the connection is down or after you swipe the app away.
- The Android app includes Google's barcode scanner, which the camera library uses to read the QR code.

## How to install CHERNOBYL

CHERNOBYL is not on Google Play. You install it from the downloads at the top of this page:

1. On the PC, run CHERNOBYL-Setup.exe. If Windows warns that it does not know the app, choose More info and then Run anyway.
2. Choose the folders your agents may work in, tick your agents and press Continue. The app shows the code for your phone.
3. On the phone, install the APK. Android asks you to allow installs from your browser or file manager the first time.
4. Open the app, choose Connect your computer and scan the code. You do this once.
5. To use it away from home, turn on Use it away from home in the Windows app and scan a new code.

*The first screen: connect your computer, or look around in the demo.*

*Your first task: an agent, what it should do and a folder.*

[The CHERNOBYL user guide](https://github.com/NDcompany/Chernobyl/wiki) has marked pictures for every step and a page for when something does not work. OpenCode, the terminal and the Android 4.4 app are set up with [the PowerShell script](https://github.com/NDcompany/Chernobyl/wiki/Set-up-with-the-script). For automatic updates, add the repository to [Obtainium](https://github.com/ImranR98/Obtainium), a free Android app that installs apps from their GitHub releases.

We have also written guides for two of the agents: [how to approve Claude Code prompts from your phone](https://ndcompany.in/blogs/approve-claude-code-from-phone) and [how to control Google Antigravity from your phone](https://ndcompany.in/blogs/antigravity-remote-control-phone), with each vendor's own remote control compared.

## Help build CHERNOBYL

You do not need to write code to help. Trying the app on your phone and telling us what broke is worth as much, because we cannot buy every phone. Design, translations and clearer instructions are welcome too.

- [Starter tasks](https://github.com/NDcompany/Chernobyl/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22good%20first%20issue%22) are small, each says what done looks like, and we answer questions on the task itself.
- [The contributing guide](https://github.com/NDcompany/Chernobyl/blob/main/CONTRIBUTING.md) explains how to set up the project, how a change is reviewed and how you are credited.

## Frequently asked questions

**What is CHERNOBYL?**

CHERNOBYL is a free, open-source Android app that shows what the AI coding agents on your Windows PC are doing and lets you answer what they ask, write to them and start new tasks. It connects to a small program on your own computer, with no cloud server in between.

**Which AI agents does CHERNOBYL work with?**

Eight, as of version 0.5.0: Claude Code, Codex, Google Antigravity, OpenCode, Hermes, Goose, GitHub Copilot CLI and Crush. Claude Code sessions you started in a terminal or VS Code show on the phone too. OpenClaw is not supported yet.

**Does CHERNOBYL work away from home?**

Yes. Turn on Use it away from home in the Windows app and scan a new code once. Phone and PC then find each other over the Tor network and, where their networks allow it, talk directly. It is free and needs no account or router settings. On a network that blocks Tor you need a VPN such as Tailscale or a tunnel such as ngrok.

**Does CHERNOBYL need an account or a cloud server?**

No. There is no CHERNOBYL account, server, analytics or paid version. The agents still send your prompts to their own providers, as they do at the desk.

**How is the connection between phone and PC protected?**

You pair a phone by scanning a QR code that works once and expires after five minutes. It carries a key made for that phone, which both sides use to prove who they are. After that every message is encrypted and numbered, so a copied or altered message is refused. You can remove a phone from the PC at any time. No independent security assessment has been done yet.

**Can several phones use the same computer?**

Yes, since version 0.5.0. They can work at the same time, in the same session or in different ones, and a request answered on one phone disappears from the others. One phone can also hold several computers.

**Which phones and computers does CHERNOBYL run on?**

The app needs Android 7.0 or later, and a separate app covers Android 4.4 tablets. The computer needs Windows 10 or 11. There is no iPhone app and no version for Mac or Linux.

**Is CHERNOBYL on Google Play?**

No. The signed Android app, the Windows app and their checksums are on the project's GitHub releases page. Obtainium, a free Android app, can install it from there and keep it updated.

**Can I try CHERNOBYL without setting up a PC?**

Yes. Choose Try the demo on the first screen. It shows made-up agents, sessions and requests, is marked Demo at the top, and runs nothing on any computer.

**Who built CHERNOBYL, and what is its licence?**

Our founder, Nakshatra Ranjan Saha, CEO of N&D Co., designed and built it, using AI coding assistants for some of the work, and N&D Co. publishes it on GitHub. It is free software under the GNU General Public License v3.0: you may use, study, change and share it, commercially too, and if you share a changed version you must publish its source under the same licence.

## More open-source work

Rust

By N&D Co., AGPL-3.0 licence

### [ShoutingToad](https://ndcompany.in/open-source/shoutingtoad)

A free, open-source SEO spider for Windows, macOS and Linux. It crawls your site like a search engine and audits every page against 484 checks, with reports you can hand to a client.

See the project

Rust

By N&D Co., AGPL-3.0 licence

### [NosyJackdaw](https://ndcompany.in/open-source/nosyjackdaw)

A free, open-source engine for studying thousands of websites at once. Describe a study as a job file, let it collect DNS, TLS, pages and archive history unattended, then ask questions of the results with SQL.

See the project

Python

By Nakshatra Ranjan Saha, MIT licence

### [MailGrab](https://ndcompany.in/open-source/mailgrab)

A crawler for checking which email addresses your own websites publish, and on which pages. It checks robots.txt by default and also runs as an MCP server.

See the project

## Need a tool built for your business?

Our [software development](https://ndcompany.in/services/software-development) service builds web applications and internal tools. Tell us what you need in a few lines and we will reply with questions or a quote.

[Get a quote](https://ndcompany.in/#contact)

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://ndcompany.in/open-source/chernobyl#webpage",
      "url": "https://ndcompany.in/open-source/chernobyl",
      "name": "CHERNOBYL: control AI agents from your phone | N&D Co.",
      "description": "CHERNOBYL is a free, open-source Android app to follow, steer and approve Claude Code, Codex, Antigravity and five more AI agents on your PC. No cloud server.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/open-source/chernobyl#breadcrumb"
      },
      "inLanguage": "en-IN",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/open-source/chernobyl-16x9.png",
        "width": 1200,
        "height": 675
      },
      "mainEntity": {
        "@id": "https://ndcompany.in/open-source/chernobyl#code"
      },
      "dateModified": "2026-12-26"
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://ndcompany.in/open-source/chernobyl#code",
      "name": "CHERNOBYL",
      "description": "A free Android app to follow, steer and approve the AI agents on your PC, from Claude Code and Codex to Antigravity and Goose. It is encrypted end to end, with no cloud server and no account.",
      "abstract": "CHERNOBYL is a free, open-source Android app that lets you follow and control the AI coding agents running on your Windows PC. You see what each agent is doing, allow or deny the commands it wants to run, write to it and start new tasks, whether you are in the next room or in another city. It works with eight agents: Claude Code, Codex, Google Antigravity, OpenCode, Hermes, Goose, GitHub Copilot CLI and Crush. The phone talks to a small program on your own computer. There is no CHERNOBYL server, no account and no paid version, and everything between phone and PC is encrypted end to end. You install one Windows app, scan one code with the phone, and you are connected. Our founder, Nakshatra Ranjan Saha, started it in October 2026 and uses it at work every day. This page also tells how it was built: which versions there have been, what broke once it was in real use, and how each fault was fixed.",
      "url": "https://ndcompany.in/open-source/chernobyl",
      "codeRepository": "https://github.com/NDcompany/Chernobyl",
      "programmingLanguage": "TypeScript and Rust",
      "license": "https://github.com/NDcompany/Chernobyl/blob/main/LICENSE",
      "version": "v0.5.0",
      "dateCreated": "2026-10-21",
      "image": [
        "https://ndcompany.in/assets/images/open-source/chernobyl-v2.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-agents.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-home.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-request.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-file-change.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-allow-everything.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-finished.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-changes.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-terminal.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-decided.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-computers.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-tablet-session.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-tablet-approvals.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-welcome.webp",
        "https://ndcompany.in/assets/images/open-source/chernobyl-05-new-task.webp"
      ],
      "author": {
        "@id": "https://ndcompany.in/#founder"
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "sameAs": [
        "https://github.com/NDcompany/Chernobyl",
        "https://github.com/NDcompany/Chernobyl/wiki"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ndcompany.in/open-source/chernobyl#breadcrumb",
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
          "name": "Open source",
          "item": "https://ndcompany.in/open-source"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "CHERNOBYL"
        }
      ]
    }
  ]
}
```
