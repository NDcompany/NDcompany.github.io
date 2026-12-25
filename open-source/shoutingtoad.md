---
title: "ShoutingToad: free SEO spider for Windows, Mac and Linux"
description: "A free, open-source SEO spider for Windows, macOS and Linux: 484 checks, client-ready reports and up to 5 million URLs, with no account and no paid tier."
url: "https://ndcompany.in/open-source/shoutingtoad"
type: "SoftwareSourceCode"
modified: "2026-12-26"
image: "https://ndcompany.in/assets/open-source/shoutingtoad-16x9.png"
---

![ShoutingToad logo: an engraved toad with its mouth open on a green square](https://ndcompany.in/assets/images/open-source/shoutingtoad-icon.webp)

Open source · Rust

# ShoutingToad SEO Spider: a free, open-source website crawler

A free, open-source SEO spider for Windows, macOS and Linux. It crawls your site like a search engine and audits every page against 484 checks, with reports you can hand to a client.

Updated 26 December 2026

- **Built by:** N&D Co.
- **Language:** Rust
- **Licence:** AGPL-3.0
- **Version:** v1.5.1, released on 26 December 2026
- **Runs on:** Windows 10 and 11, macOS 11 or newer, 64-bit x86 Linux
- **Checks:** 484 built-in checks in 30 categories

[Download ShoutingToad](https://github.com/NDcompany/ShoutingToad/releases/latest)[ShoutingToad on GitHub](https://github.com/NDcompany/ShoutingToad)[ShoutingToad documentation](https://github.com/NDcompany/ShoutingToad/wiki)

## Overview

ShoutingToad SEO Spider is a website crawler that finds the SEO and UX problems on a site. Point it at a website and it visits every page the way a search engine does, then checks each one against 484 built-in checks in 30 categories: broken links, redirects, titles, descriptions, headings, canonicals, hreflang, structured data, security headers, performance, accessibility and AI search readiness. Every finding says what is wrong, why it matters and how to fix it.

It is free and open source under the AGPL-3.0 licence, with no account, no licence key and no paid tier. It runs on Windows, macOS and Linux as a desktop app, and the same program works from the command line, so you can run an audit on every deploy in GitHub Actions or any other CI.

We built ShoutingToad at N&D Co., the team behind our [SEO services](https://ndcompany.in/services/seo-services), and released it so anyone can use it, read the code and improve it. It is written in Rust and custom made: the crawler, the audit engine, the reports and the desktop app are our own code, built on the open-source libraries listed further down.

## Links, versions and releases

**ShoutingToad: website, code, versions and releases**

| Item | Details |
| --- | --- |
| Source code | [The ShoutingToad repository on GitHub](https://github.com/NDcompany/ShoutingToad) |
| Documentation | [The ShoutingToad documentation](https://github.com/NDcompany/ShoutingToad/wiki) |
| Current version | v1.5.1, released on 26 December 2026: [release notes for v1.5.1](https://github.com/NDcompany/ShoutingToad/releases/tag/v1.5.1) |
| All releases | [Every ShoutingToad release on GitHub](https://github.com/NDcompany/ShoutingToad/releases) |
| Commit history | [Every ShoutingToad commit on GitHub](https://github.com/NDcompany/ShoutingToad/commits/main), from the first on 23 November 2026 |
| Contribute | [Starter tasks for ShoutingToad](https://github.com/NDcompany/ShoutingToad/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) and [the ShoutingToad contributing guide](https://github.com/NDcompany/ShoutingToad/blob/main/CONTRIBUTING.md) |
| Licence | [The AGPL-3.0 licence](https://github.com/NDcompany/ShoutingToad/blob/main/LICENSE) |

## Download ShoutingToad

Every build is on the [ShoutingToad releases page](https://github.com/NDcompany/ShoutingToad/releases) on GitHub. These buttons download the latest release straight from there:

- [Windows installer: ShoutingToad-Setup-x64.exe, Windows 10 and 11 (64-bit)](https://github.com/NDcompany/ShoutingToad/releases/latest/download/ShoutingToad-Setup-x64.exe)
- [Windows portable: Zip file, nothing to install](https://github.com/NDcompany/ShoutingToad/releases/latest/download/shouting-toad-x86_64-pc-windows-msvc.zip)
- [macOS, Apple Silicon: App bundle for M-series Macs, macOS 11 or newer](https://github.com/NDcompany/ShoutingToad/releases/latest/download/ShoutingToad-aarch64-apple-darwin.app.zip)
- [macOS, Intel: App bundle for Intel Macs, macOS 11 or newer](https://github.com/NDcompany/ShoutingToad/releases/latest/download/ShoutingToad-x86_64-apple-darwin.app.zip)
- [Linux: Tarball with an install script, 64-bit x86](https://github.com/NDcompany/ShoutingToad/releases/latest/download/shouting-toad-x86_64-unknown-linux-gnu.tar.gz)
- [Checksums: SHA256SUMS.txt, to check a download](https://github.com/NDcompany/ShoutingToad/releases/latest/download/SHA256SUMS.txt)

1. Windows: run the installer. "Install for me only" needs no admin rights, and it adds Start menu shortcuts, opens .shoutingtoad files and can put the command line on your PATH. The portable zip needs no install: unzip it and run shouting-toad.exe.
2. macOS: unzip the app, drag ShoutingToad.app to Applications, then right-click it and choose Open the first time.
3. Linux: extract the tarball and run ./install_linux.sh, or run it as root to install it for every user.
4. Homebrew: brew install oceanofanything/tap/shouting-toad. Scoop users on Windows can add [our bucket](https://github.com/OCEANOFANYTHING/homebrew-tap).

The builds are not code-signed or notarised, so Windows SmartScreen and macOS warn before the first run. To be sure a file is the one we published, check it against SHA256SUMS.txt, or run gh attestation verify with the file name and --repo NDcompany/ShoutingToad, which proves that this repository built it. ShoutingToad never updates itself: to update, download the new release, and the Windows installer replaces the program in place, keeping your settings and saved crawls.

On Linux you can also install straight from GitHub with one command:

```bash
curl -fsSL https://raw.githubusercontent.com/NDcompany/ShoutingToad/main/installer/install_linux.sh | bash
```

## Crawl a site and see what to fix

Type a website address and press Start. robots.txt is respected by default. While the crawl runs, the Overview fills in: a health score from 0 to 100, the number of URLs crawled and indexable, the Issues, Warnings and Opportunities found, the top findings, response codes, crawl depth and content types. You can pause, resume or stop at any time, and stopping keeps what was crawled.

*The Overview after crawling books.toscrape.com, a public practice site: health score, summary cards and the top findings.*

*The URL table, the Issues panel on the left and the URL inspector for the selected page at the bottom.*

### The Issues panel

Every check that fired is listed on the left, grouped by category, with the number of URLs it affects. Filter by Issue, Warning or Opportunity, hover a finding for what it means and how to fix it, and click it to list the affected URLs in the table.

### The URL table and inspector

The table lists every crawled URL with its status, indexability, title and title length, word count, depth, inlinks, response time, size and issue count. Quick filters such as Internal, Images, Not 200 and Non-Indexable, a search box and sortable columns narrow it down. Click a URL and the inspector at the bottom shows it in ten tabs: Details, Issues, Inlinks, Outlinks, Images, HTTP Headers, SERP Snippet, Structured Data, Rendered and CWV (Core Web Vitals). The SERP Snippet tab previews the Google result on desktop and on phones, with the title and description widths in pixels.

*One finding selected: the pages that share a title, with what it means and how to fix it.*

*The SERP Snippet tab: a preview of the search result with title and description widths in pixels.*

### Spider settings and list mode

Spider settings control how the crawl behaves: the URL limit (100,000 by default, up to 5,000,000), depth, threads, the delay between requests to the same host, the timeout, the user agent (with presets for Googlebot on phones and desktops, Bingbot and Chrome), robots.txt, subdomains, external link checks, include and exclude patterns, and custom search and extraction with regular expressions. List mode audits exactly the URLs you paste in (or a text file of URLs on the command line), without following links on the page, and gives you the same tables, panels and reports. A URL that redirects is followed to its final page.

Use version 1.5.1 or later for large pages. In older versions a page whose download broke off could count as whole, with a wrong word count and no headings. The guide on [finding such pages in an older crawl](https://github.com/NDcompany/ShoutingToad/wiki/Troubleshooting-and-FAQ#large-pages-with-a-wrong-word-count-and-no-headings-before-151) shows what to look for.

## What does ShoutingToad check?

ShoutingToad runs 484 built-in checks in 30 categories: 151 Issues, 230 Warnings and 103 Opportunities. Each has an id, such as titles.duplicate, a type and a priority. Help > All 484 checks lists them in the app with what each means and how to fix it, and the command shouting-toad checks prints the full list as CSV.

**ShoutingToad checks by category**

| Category | Checks | What it covers |
| --- | --- | --- |
| Response Codes | 59 | Redirect and error codes, failed requests, robots.txt blocks, rate limits and bot checks, internal and external |
| Structured Data | 69 | JSON-LD errors and the required or recommended properties of common types |
| Security | 25 | HTTPS, mixed content, security headers and cookie flags |
| Links | 22 | Broken links, anchor text, inlinks, crawl depth and link attributes |
| URL | 19 | Length, parameters, case, underscores and other URL problems |
| Canonicals | 18 | Missing, conflicting and broken canonical tags |
| Sitemaps | 18 | Missing or invalid sitemaps, size limits and the URLs they list |
| Performance | 21 | Response time, page weight, compression, caching, render-blocking files, layout shift and how the largest image loads |
| Page Titles | 17 | Missing, duplicate, too long or too short, and pixel width |
| Images | 17 | Alt text, file size, format, dimensions, lazy loading and broken images |
| Directives | 17 | Meta robots and X-Robots-Tag rules |
| Accessibility | 17 | Labels, accessible names, language, landmarks, captions, contrast, keyboard focus and the axe-core rules |
| Meta Description | 14 | Missing, duplicate, too long or too short |
| Redirects | 13 | Chains, loops, broken targets, meta refresh and JavaScript redirects |
| Hreflang | 13 | Language and region tags and their return links |
| Social | 13 | Open Graph and Twitter card tags |
| Core Web Vitals | 12 | LCP, INP and CLS field data rated poor or needs improvement |
| Validation | 12 | Doctype, head and body structure, character encoding and deprecated elements |
| Robots.txt | 11 | Missing, unreachable or invalid files, site-wide blocks and Sitemap lines |
| Resources | 11 | Broken, redirected or heavy CSS and JavaScript, and third-party scripts |
| Content | 10 | Thin, duplicate and placeholder content, soft 404s and readability |
| Mobile | 10 | Viewport, zoom, plugins, frames, touch icons and the layout on a phone screen |
| AI Search | 9 | What AI crawlers can reach, read and quote |
| Rendering | 9 | Content, links and tags that change after JavaScript, plus script errors |
| H1 | 7 | The main H1 heading of each page |
| Pagination | 6 | rel next and prev links and the pages they point to |
| H2 | 5 | H2 subheadings |
| Headings | 4 | The order of heading levels |
| Meta Keywords | 3 | Leftover keyword tags |
| AMP | 3 | AMP pages and their links |

Response Codes count most HTTP statuses as a check of their own, for internal and external URLs, and most Structured Data checks are one per property, which is why those two are the biggest. 31 checks need an optional feature to fire: the Rendering checks and three Accessibility checks need JavaScript rendering on, one more Accessibility check needs the --axe option, three Mobile and three Performance checks need the --phone option, and the Core Web Vitals checks need a free Chrome UX Report API key.

*The list of every check in the app, in version 1.1.1, which had 476. Select one to see its type, priority, id and fix.*

## Reports you can hand to a client

Reports > HTML audit report writes one self-contained web page: the health score, a summary of the crawl and every finding with what it means, how to fix it and the affected URLs. It needs no internet connection or other files, takes a client name and a "prepared by" line, and prints to PDF from any browser.

Reports > Accessibility (WCAG/EAA) report writes the accessibility starter report. It relates the accessibility, mobile and image checks to the success criteria of WCAG 2.2 Level A and AA, with pass and fail counts and the affected URLs for each. It covers 17 of the 55 Level A and AA criteria, each only in part, and says so on the page: it is a starting point for a manual review, not a compliance statement. With JavaScript rendering on it also measures text contrast, visible keyboard focus and click handlers that only work with a mouse.

*The HTML audit report: one web page you can send or print to PDF.*

*The accessibility starter report, by WCAG 2.2 success criterion, with its notice that manual testing is still needed.*

Export saves the URL table, the issues summary, every issue with its URLs, inlinks, outlinks, images and redirect chains as CSV files, or all of them into one folder. File > Save crawl keeps the whole crawl in one .shoutingtoad file (compressed JSON that any gzip tool can read) to open later, compare or share.

## AI search readiness and the AI title writer

After a crawl, ShoutingToad tests 18 AI crawlers on your start page and the four most linked indexable pages. It requests those pages as 16 of them, by their published user agents: search crawlers such as OAI-SearchBot, Claude-SearchBot and PerplexityBot, crawlers that fetch a page when someone asks, such as ChatGPT-User, and training crawlers such as GPTBot, ClaudeBot and CCBot. The other two, Google-Extended and Applebot-Extended, are robots.txt names only, so for them it checks your robots.txt rules. It compares each answer with a normal request and with a request that claims to be Googlebot, so a firewall, CDN or bot challenge that blocks AI crawlers shows up separately from your robots.txt rules. It also flags content that is invisible without JavaScript and scores how quotable each section of a page is.

That takes about 90 extra requests for five pages, four at a time. It is on by default and the command-line option --no-ai-bots turns it off. Our [study of AI crawler blocking on small business sites](https://ndcompany.in/blogs/ai-crawler-blocking-study) explains why the difference between robots.txt and a firewall block matters.

*AI search readiness: the result for each AI crawler on the start page and the four most linked pages.*

### The AI title and description writer

Tools > Title & description writer suggests titles and meta descriptions for indexable pages whose title or description is missing, too short or too long. The default provider, Offline rules, uses no AI at all and reuses text already on the page, so nothing leaves your computer. You can also connect OpenAI or any compatible server, including local models in Ollama or LM Studio, Anthropic Claude or Google Gemini with your own API key. Keys stay in memory and are never written to disk. It only suggests text and never changes your website, and the suggestions export to CSV.

What a local model can do depends on your computer. Our founder [tested eight local model setups on two laptops](https://scriptxeno.github.io/posts/local-llm-for-coding-tested/) with small coding tasks, which shows the speeds to expect on that kind of machine.

### Descriptions for pictures that have none

Version 1.5.0 added a picture description writer, in Tools and as the alt-text command. It finds pictures with no alt attribute, or with only a generic word or a file name, and asks a vision model for a suggestion. A model on your own computer, through Ollama or LM Studio, does it for free and keeps the pictures with you; OpenAI, Anthropic and Gemini work with your own key and charge you for each picture. Nothing is sent until you choose a service. A model can be wrong about what it sees, so read every suggestion before you use it.

### Which pictures say they were made with AI?

The --ai-labels option, or Read AI labels in pictures in Spider settings, shows which picture files say they were made or edited with AI. It reads the IPTC source type and C2PA content credentials, and it does not verify their signature. A picture without a label can still be made with AI, because many tools write none and many websites remove it. The option is off by default because it downloads every picture. The guide on [picture descriptions and AI labels](https://github.com/NDcompany/ShoutingToad/wiki/Picture-Descriptions-and-AI-Labels) covers both.

## JavaScript rendering and Core Web Vitals

Some sites build their pages with JavaScript, so the HTML a crawler first receives is nearly empty. Turn on JavaScript rendering and ShoutingToad opens each page in a Chromium-based browser already on your computer (Chrome, Chromium, Edge or Brave; it downloads nothing), headless, in a temporary profile that is deleted afterwards. The Rendered tab shows the raw HTML and the rendered page side by side, and nine Rendering checks flag content and links that only exist after JavaScript, titles, H1s, canonicals and robots tags that JavaScript changes, plus JavaScript errors and timeouts. Links that appear only after rendering are followed too.

*The Rendered tab: raw HTML against the rendered page on a site that builds its content with JavaScript.*

Core Web Vitals come from Google's Chrome UX Report, the field data of real Chrome users, with your own free Google API key. ShoutingToad fetches LCP, INP, CLS, FCP and TTFB for phones and desktops, for the whole origin and for each indexable URL (up to 500 by default), shows them in the inspector's CWV tab and flags poor and needs-improvement LCP, INP and CLS. Our guide to [Core Web Vitals](https://ndcompany.in/blogs/core-web-vitals-explained) explains what each one measures.

## Compare crawls, plan migrations and find internal links

### Compare two crawls

Tools > Compare with a saved crawl shows what changed since the last crawl: findings that are new, fixed or still there for each check, URLs added and removed, and changes to status codes, indexability, titles, descriptions, H1s, canonicals, meta robots and word counts, with the change in health score. It writes a comparison report and CSV files too.

*Comparing two crawls of the same site: what is new, what was fixed and what is still there.*

### Site migrations

Crawl the old site and the new one (staging is fine) and Tools > Migration redirect mapper proposes a new URL for every old one: the same URL, the same path, then matching titles, H1s, content and words in the URL, each with a confidence score and the reason. You can edit any target, then export redirect_map.csv and ready-made rules for Apache (.htaccess), nginx, Netlify (_redirects) and Cloudflare bulk redirects. URLs with no match stay out of the server rules until you decide. After launch, shouting-toad validate-redirects checks the live old URLs and lists every one that does not redirect with a 301 straight to its new page.

*The migration redirect mapper: a proposed new URL for each old one, with a confidence score and the reason.*

### Internal link finder

Tools > Internal link finder lists pages that mention another page's H1 or title in their text without linking to it, with the sentence around the mention. It works on the crawl you already have, with no extra requests, no AI and no key, and exports to CSV.

*The internal link finder: phrases that could link to another page of the same site.*

## Command line, CI and rule packs

The crawl, the audit, the reports, crawl comparison and the migration tools also run from the command line. Each crawl writes report.html, the CSV files, accessibility.html, ai_bots.csv and a crawl.shoutingtoad file that opens in the app. Since version 1.1.1 it also writes robots.csv, hosts.csv, tech.csv (the platforms and tools each site uses), schema.csv and run.json, which records the version, settings and timings. --exports picks the files you want.

```bash
shouting-toad crawl https://example.com --out report --max-urls 5000
shouting-toad list urls.txt --out report
shouting-toad checks
shouting-toad compare before.shoutingtoad after.shoutingtoad --out comparison
shouting-toad migrate old-site.shoutingtoad new-site.shoutingtoad --out migration
shouting-toad validate-redirects migration/redirect_map.csv --out redirect-check
shouting-toad page-data report/crawl.shoutingtoad --gsc Pages.csv --ga4 ga4.csv --out page-data.csv
```

### An SEO quality gate for every deploy

In CI, ShoutingToad can stop a deploy that would harm search: --fail-on high exits with code 2 when the site has Issues at that priority, --fail-on-check fails on checks you name, and --baseline with --fail-on-new fails only on Issues that are new since the last crawl, so a site with known problems can still ship. Exit code 3 means that more than 3% of the URLs failed because of the machine's own network or DNS, so a bad connection does not look like a broken site. --summary-md writes a Markdown summary for a pull request, and --badge writes an SEO health badge for your README. In the app, Reports > CI workflow (GitHub Actions) writes a ready-made GitHub Actions workflow that runs on every push to main, every week and on demand.

```bash
shouting-toad crawl https://staging.example.com --out seo-report \
  --baseline previous/crawl.shoutingtoad --fail-on-new high \
  --summary-md seo-report/summary.md --badge seo-report/seo-badge.svg
```

*Reports > CI workflow (GitHub Actions): a workflow written for you.*

### Which pages with traffic have problems?

Version 1.2.0 added page-data. It joins page exports from Search Console, GA4 and Bing Webmaster Tools to a crawl you already saved and writes one row per page, most clicks first, with its status, issues, position and sessions. It also lists pages that get traffic but that the crawl did not find. The command only reads the files, so it needs no account or API key. The [command line guide](https://github.com/NDcompany/ShoutingToad/wiki/Command-Line) says which export to download.

### Does a page work on a phone?

Version 1.3.0 added --phone, which opens every page on a screen 390 pixels wide in the Chrome or Edge on your computer. It reports pages that scroll sideways, links and buttons too small to tap, and pages where most of the text is small. render_details.csv names the elements behind each finding. It loads the pictures too, so the crawl is slower.

The --screenshots option does the same and also saves a full-page picture of every page on a desktop and on a phone. Use version 1.4.1 or later for this: older versions could leave a picture incomplete or missing. The guide on [phone layout and screenshots](https://github.com/NDcompany/ShoutingToad/wiki/JavaScript-Rendering#phone-layout-and-screenshots) explains both.

```bash
shouting-toad list urls.txt --screenshots pictures --out report
```

### What moves when a page loads?

Since version 1.4.0, --phone also looks at how each page loads on a desktop screen. It reports content that moves (a layout shift above 0.1), a largest image that loads lazily and a largest image set as a CSS background, and it names the elements. The loading times it shows are from your own computer, so no check uses them. The guide on [how the page loads](https://github.com/NDcompany/ShoutingToad/wiki/JavaScript-Rendering#how-the-page-loads) has the details.

### Accessibility rules from axe-core

Version 1.4.0 also added --axe. It runs about 70 WCAG A and AA rules of [axe-core](https://github.com/dequelabs/axe-core), the open-source accessibility engine by Deque Systems, on every rendered page and adds a table of the failed rules to the accessibility report. It needs Chrome or Edge on your computer and adds up to about 2 seconds a page. Text contrast is measured by our own check, and content inside frames is not looked at. Automatic rules cover only part of WCAG, so a page that passes them still needs a manual review.

```bash
shouting-toad list urls.txt --axe --phone --out report
```

### Are the quotes and numbers really on the page you link to?

Version 1.5.0 added check-sources. It looks up the quotes and numbers of an article on the pages it links to and writes one row for each: found, rounded, not found, or why a page could not be read. It uses no AI. Not found means a person should look, because the figure can be your own or sit in a picture. PDF files are not read. The guide on [checking sources](https://github.com/NDcompany/ShoutingToad/wiki/Checking-Sources) explains every result.

```bash
shouting-toad check-sources draft.html --out check.csv
```

### Many sites and archived pages

Version 1.1.1 added commands for bigger and older sources. Each one is explained in the guide pages on [crawling many sites](https://github.com/NDcompany/ShoutingToad/wiki/Crawling-Many-Sites) and [archived pages](https://github.com/NDcompany/ShoutingToad/wiki/Archived-Pages).

- --resume continues a run that stopped, and --format ndjson writes one line per URL during the crawl.
- list --per-site-pages also fetches the price, booking, contact and similar pages of each site in your list.
- wayback list, wayback history and wayback download work with the Wayback Machine, and list --wayback with a year runs every check on the archived copies.
- list --warc audits the responses in a WARC file, and list --cc-index looks URLs up in Common Crawl. Neither sends a request to the sites themselves.
- --save-html keeps every fetched page, so reextract can run new searches over them offline.

If you crawl long lists of sites on Linux or macOS, use version 1.2.0 or later. Older versions could run out of open files partway through a long list and report working sites as failed, so crawl those lists again.

### Rule packs: checks of your own

A rule pack adds checks written as a small TOML file: CSS selectors and regular expressions on the HTML, URL, headers, status codes and page metrics, combined with all, any and not. Their findings appear wherever the built-in checks do, in the health score and in --fail-on-check. Rule packs are data, not code: they cannot run programs, read files or make network requests. Four starter packs come with it, for Shopify, WordPress, local SEO and e-commerce, with 42 rules between them.

```plaintext
[[rule]]
id = "old-shop-links"
name = "Links to the old shop"
kind = "issue"
priority = "high"
fix = "Link to /store/ instead."
when = { selector = 'a[href*="shop.example.com"]' }
```

## Privacy and crawling responsibly

- No telemetry, no account and no licence server. ShoutingToad sends requests only to the site you crawl, the external links and files that site uses (unless you turn external checks off) and, if you choose to use them, your AI provider, Google's Chrome UX Report API, the Internet Archive or Common Crawl, and a DNS server you name.
- It never checks for updates in the background.
- API keys stay in memory and are never written to disk. In the app, crawls are saved only when you save them.
- robots.txt is read before the first page and respected by default. Turning that off shows a warning, and should only be done on sites you own or have permission to audit.
- It identifies itself as ShoutingToad in its user agent, with a link to the project, unless you choose another.
- It does not solve CAPTCHAs or try to get around a site's bot protection. Such pages are listed as Blocked by a Bot Check, and links to sites that refuse crawlers are not reported as broken.

The defaults are 6 threads with no delay between requests, which suits your own site. If a server answers 429, too many requests, ShoutingToad pauses requests to that host only, for as long as the server asks (up to 300 seconds by default), then tries the URL again. URLs still refused get another try at the end of the crawl, and any that never get through are listed as not checked, not as broken. For a site you do not own, the user guide recommends 1 or 2 threads and a delay of at least one second.

## How we built and tested ShoutingToad

**What ShoutingToad is built with**

| Part | Built with |
| --- | --- |
| Language | Rust (2021 edition, Rust 1.87 or newer to build), about 43,500 lines of code plus about 10,600 lines of tests |
| Desktop app | egui and eframe, one window on Windows, macOS and Linux |
| Crawler | reqwest with rustls and HTTP/2, gzip and Brotli; HTML parsed with scraper, sitemaps with roxmltree |
| Audit engine | Each check is its own test over every page, run in parallel; near duplicates found by simhash |
| JavaScript rendering | Your installed Chromium-based browser, driven through the Chrome DevTools Protocol by our own client on 127.0.0.1 |
| Accessibility rules | axe-core 4.14.1 by Deque Systems, unchanged, under the Mozilla Public License 2.0, for the --axe option |
| Releases | Built for four targets by GitHub Actions. Each release is test-run with a real crawl on Windows, Linux and an Intel Mac before it is published |

### What we measured

We took these measurements on version 1.0.0 and have not repeated them since.

- A crawl of books.toscrape.com, a public practice site, from our development PC at 8 threads: 3,125 URLs in about two minutes, about 26 URLs a second. On a live site, speed depends mostly on the server and your connection.
- A synthetic test site served from the same computer, with every network delay removed: 60,010 URLs in 28.4 seconds at 32 threads on a 16-core PC, about 2,100 URLs a second, with the four starter packs loaded (516 checks).
- Hostile test pages, such as 100,000 nested tags, a 25 MB page, binary data, invalid text encoding, redirect loops and a calendar trap: a 5,000-URL crawl finished in 21 seconds without a crash.
- Memory: about 50 KB per crawled page, because the whole crawl is kept in memory.
- JavaScript rendering on quotes.toscrape.com/js, from the same PC: 481 URLs in about two minutes with four browser tabs, about 4 URLs a second.

Before release we crawled public sites and checked the findings by hand, ran 25 end-to-end test cases against a local site built to trigger the checks, and ran every command against real sites. Writing the user guide, with its screenshots, turned up about 40 more problems, all fixed before version 1.0.0.

### Known limits

- The whole crawl is kept in memory, so crawls of hundreds of thousands of URLs need several GB of RAM.
- Builds are not code-signed or notarised, so Windows and macOS warn before the first run.
- The Apple Silicon build is made on an Intel Mac. It is tested after the release, when GitHub has an Apple Silicon Mac free, so on release day that test may still be waiting.
- The prebuilt Linux version is for 64-bit x86 only; other processors can build from source.
- Sites behind strong bot protection may refuse a crawler, and ShoutingToad will not try to get past it. It lists those pages as Blocked by a Bot Check.
- Core Web Vitals need your own Google API key, and the Chrome UX Report has data only for pages with enough Chrome users.
- The internal link finder matches exact phrases only.
- The accessibility report covers part of WCAG 2.2 and cannot replace a manual review.

Questions about a technical audit for your own site? Our [technical SEO checklist](https://ndcompany.in/blogs/technical-seo-checklist) covers what to fix first, and [RankGuru](https://ndcompany.in/tools/rankguru), our free on-page checker, checks a single page in your browser.

## Frequently asked questions

**What is ShoutingToad SEO Spider?**

ShoutingToad SEO Spider is a free, open-source website crawler for SEO audits. It visits every page of a site the way a search engine does and checks each one against 484 built-in checks in 30 categories, from broken links and redirects to titles, canonicals, structured data, accessibility and AI search readiness. It runs on Windows, macOS and Linux, as a desktop app or from the command line.

**Is ShoutingToad really free? Is there a URL limit?**

Yes. It is free and open source under the AGPL-3.0 licence, with no account, no licence key and no paid tier. A crawl stops at 100,000 URLs by default, and you can raise that in Spider settings to 5,000,000. The practical limit is memory: the whole crawl is kept in memory, at about 50 KB per page.

**Which operating systems does ShoutingToad run on?**

Windows 10 and 11 (64-bit), macOS 11 or newer on Apple Silicon and Intel, and 64-bit Linux on x86. Windows has an installer and a portable zip, macOS an app bundle for each processor, and Linux a tarball with an install script. Other processors can build it from source with Rust 1.87 or newer.

**Why does Windows or macOS warn me when I open it?**

The builds are not code-signed on Windows or notarised on macOS, because signing costs money and this is a free project. On Windows, SmartScreen shows "Windows protected your PC": choose More info, then Run anyway. On a Mac, right-click the app and choose Open the first time. Each release publishes SHA-256 checksums and a GitHub attestation, so you can check that the file is the one our repository built.

**Does ShoutingToad send my data anywhere?**

No. It has no telemetry, no account and no licence server, and it never checks for updates in the background. It sends requests only to the site you crawl, the external links and files that site uses (unless you turn external checks off) and, if you choose to use them, your AI provider for suggested titles and picture descriptions, Google's Chrome UX Report API for Core Web Vitals, the Internet Archive or Common Crawl for archived pages, and a DNS server you name. API keys stay in memory and are never written to disk.

**Does it respect robots.txt?**

Yes, by default. It reads robots.txt before the first page and follows its rules. You can switch that off for a site you own or have permission to audit, and the app then shows a warning. It reports a Crawl-delay but does not apply it automatically, so set a delay yourself for sites you do not own.

**Can ShoutingToad crawl JavaScript sites?**

Yes. Turn on JavaScript rendering and it uses a Chromium-based browser already on your computer (Chrome, Chromium, Edge or Brave) in headless mode, in a temporary profile it deletes afterwards. It then compares the raw HTML with the rendered page and flags content and links that only exist after JavaScript, and titles, canonicals and robots tags that JavaScript changes. Rendering is much slower than a plain crawl.

**Can I use ShoutingToad in CI or GitHub Actions?**

Yes. The command line can fail a build when a site has Issues at or above a chosen priority, when a named check fires, or only when Issues are new since the last crawl. It can also write a Markdown summary for a pull request and an SEO health badge. In the app, Reports > CI workflow (GitHub Actions) writes a ready-made workflow.

**Does ShoutingToad find orphan pages?**

Yes. An orphan page is one that no other page links to. Turn on crawling of the URLs in your XML sitemaps, and ShoutingToad flags every sitemap URL that the crawl found no link to. It also reports broken internal and external links, redirect chains and loops, and pages buried deep in the site.

**Can I check a list of URLs without crawling the whole site?**

Yes. List mode audits only the URLs you give it and follows no links: paste them into the app, or run shouting-toad list urls.txt --out report from the command line. We use list mode for our own studies, to recheck hundreds of thousands of URLs at a time.

**Can ShoutingToad check the sources in an article?**

Yes, since version 1.5.0. Run shouting-toad check-sources with the address of a page or a saved HTML file, and it looks up every quote and number on the pages the text links to, without AI. Each one is marked found, rounded, not found or on a page it could not read. Not found means a person should look, not that the claim is wrong.

**Can it check my redirects after a site migration?**

Yes. Before launch, write a redirect map of old URLs and their new pages. After launch, shouting-toad validate-redirects redirect_map.csv --out check visits every old URL and lists each one that does not go straight to its mapped page with a 301: temporary redirects, chains, 404s and wrong targets.

## More open-source work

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

TypeScript and Rust

By Nakshatra Ranjan Saha, GPL-3.0 licence

### [CHERNOBYL](https://ndcompany.in/open-source/chernobyl)

A free Android app to follow, steer and approve the AI agents on your PC, from Claude Code and Codex to Antigravity and Goose. It is encrypted end to end, with no cloud server and no account.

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
      "@id": "https://ndcompany.in/open-source/shoutingtoad#webpage",
      "url": "https://ndcompany.in/open-source/shoutingtoad",
      "name": "ShoutingToad: free SEO spider for Windows, Mac and Linux",
      "description": "A free, open-source SEO spider for Windows, macOS and Linux: 484 checks, client-ready reports and up to 5 million URLs, with no account and no paid tier.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/open-source/shoutingtoad#breadcrumb"
      },
      "inLanguage": "en-IN",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/open-source/shoutingtoad-16x9.png",
        "width": 1200,
        "height": 675
      },
      "mainEntity": {
        "@id": "https://ndcompany.in/open-source/shoutingtoad#code"
      },
      "dateModified": "2026-12-26"
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://ndcompany.in/open-source/shoutingtoad#code",
      "name": "ShoutingToad",
      "description": "A free, open-source SEO spider for Windows, macOS and Linux. It crawls your site like a search engine and audits every page against 484 checks, with reports you can hand to a client.",
      "abstract": "ShoutingToad SEO Spider is a website crawler that finds the SEO and UX problems on a site. Point it at a website and it visits every page the way a search engine does, then checks each one against 484 built-in checks in 30 categories: broken links, redirects, titles, descriptions, headings, canonicals, hreflang, structured data, security headers, performance, accessibility and AI search readiness. Every finding says what is wrong, why it matters and how to fix it. It is free and open source under the AGPL-3.0 licence, with no account, no licence key and no paid tier. It runs on Windows, macOS and Linux as a desktop app, and the same program works from the command line, so you can run an audit on every deploy in GitHub Actions or any other CI. We built ShoutingToad at N&D Co., the team behind our SEO services, and released it so anyone can use it, read the code and improve it. It is written in Rust and custom made: the crawler, the audit engine, the reports and the desktop app are our own code, built on the open-source libraries listed further down.",
      "url": "https://ndcompany.in/open-source/shoutingtoad",
      "codeRepository": "https://github.com/NDcompany/ShoutingToad",
      "programmingLanguage": "Rust",
      "license": "https://github.com/NDcompany/ShoutingToad/blob/main/LICENSE",
      "version": "v1.5.1",
      "dateCreated": "2026-11-23",
      "image": [
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-v3.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-overview.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-urls.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-issue.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-serp.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-checks-v2.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-report.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-wcag.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-ai.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-rendered.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-compare.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-migrate.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-links.webp",
        "https://ndcompany.in/assets/images/open-source/shoutingtoad-ci.webp"
      ],
      "author": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "sameAs": [
        "https://github.com/NDcompany/ShoutingToad",
        "https://github.com/NDcompany/ShoutingToad/wiki"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ndcompany.in/open-source/shoutingtoad#breadcrumb",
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
          "name": "ShoutingToad"
        }
      ]
    }
  ]
}
```
