---
title: "NosyJackdaw: open-source website research engine"
description: "NosyJackdaw is a free, open-source Rust engine for studying thousands of websites: DNS, TLS, crawls and hand-checked classes, stored as Parquet, asked in SQL."
url: "https://ndcompany.in/open-source/nosyjackdaw"
type: "SoftwareSourceCode"
modified: "2026-12-26"
image: "https://ndcompany.in/assets/open-source/nosyjackdaw-16x9.png"
---

![NosyJackdaw logo: an engraved jackdaw on an orange square](https://ndcompany.in/assets/images/open-source/nosyjackdaw-icon.webp)

Open source · Rust

# NosyJackdaw: an open-source engine for website research

A free, open-source engine for studying thousands of websites at once. Describe a study as a job file, let it collect DNS, TLS, pages and archive history unattended, then ask questions of the results with SQL.

Updated 26 December 2026

- **Built by:** N&D Co.
- **Language:** Rust
- **Licence:** AGPL-3.0
- **Version:** v0.1.1, released on 23 December 2026
- **Runs on:** Windows 10 and 11 (64-bit), 64-bit x86 Linux
- **Interfaces:** Command line, desktop app, MCP server

[Download NosyJackdaw](https://github.com/NDcompany/NosyJackdaw/releases/latest)[NosyJackdaw on GitHub](https://github.com/NDcompany/NosyJackdaw)[NosyJackdaw documentation](https://github.com/NDcompany/NosyJackdaw/wiki)

## Overview

NosyJackdaw is a free, open-source engine for studying thousands of websites at once. You describe a study as a job file: which sites, which checks and how often. NosyJackdaw collects the data once, on one machine with little memory, stores it as Parquet files and lets you ask it as many questions as you like in SQL, from the command line, a desktop app or an AI agent over the [Model Context Protocol](https://modelcontextprotocol.io/) (MCP).

We built it at N&D Co. for the research behind our [blog](https://ndcompany.in/blogs) and our [SEO services](https://ndcompany.in/services/seo-services), after our own study scripts kept running into the same problems: memory, flaky networks, studies that waited silently on a person, and classes nobody had checked. It is written in Rust, with [DuckDB](https://duckdb.org/) built in for the analysis, and it uses [ShoutingToad](https://ndcompany.in/open-source/shoutingtoad), our open-source SEO spider, as its crawler.

Version 0.1.1 is early development: the job file format and the command line may still change before 1.0. It runs on Windows and Linux and is licensed under the AGPL-3.0.

## Links, versions and releases

**NosyJackdaw: website, code, versions and releases**

| Item | Details |
| --- | --- |
| Source code | [The NosyJackdaw repository on GitHub](https://github.com/NDcompany/NosyJackdaw) |
| Documentation | [The NosyJackdaw documentation](https://github.com/NDcompany/NosyJackdaw/wiki) |
| Current version | v0.1.1, released on 23 December 2026: [release notes for v0.1.1](https://github.com/NDcompany/NosyJackdaw/releases/tag/v0.1.1) |
| All releases | [Every NosyJackdaw release on GitHub](https://github.com/NDcompany/NosyJackdaw/releases) |
| Commit history | [Every NosyJackdaw commit on GitHub](https://github.com/NDcompany/NosyJackdaw/commits/main), from the first on 3 December 2026 |
| Licence | [The AGPL-3.0 licence](https://github.com/NDcompany/NosyJackdaw/blob/main/LICENSE) |

## Download NosyJackdaw

Every build is on the [NosyJackdaw releases page](https://github.com/NDcompany/NosyJackdaw/releases) on GitHub. These buttons download the latest release straight from there:

- [Windows: Zip file with the command line and the desktop app, Windows 10 and 11 (64-bit)](https://github.com/NDcompany/NosyJackdaw/releases/latest/download/nosyjackdaw-x86_64-pc-windows-msvc.zip)
- [Linux: Tarball with the command line and the desktop app, 64-bit x86 Linux](https://github.com/NDcompany/NosyJackdaw/releases/latest/download/nosyjackdaw-x86_64-unknown-linux-gnu.tar.gz)
- [Checksums: SHA256SUMS.txt, to check a download](https://github.com/NDcompany/NosyJackdaw/releases/latest/download/SHA256SUMS.txt)

1. Unzip or extract the file into a folder of its own. Nothing is installed.
2. Run nosyjackdaw --version in a terminal to check it works, or open nosyjackdaw-app for the desktop app.
3. For crawls, install [ShoutingToad](https://ndcompany.in/open-source/shoutingtoad) too and set SHOUTING_TOAD_BIN to its path.

The builds are not code-signed, so Windows may warn before the first run. Check the file against SHA256SUMS.txt if you want to be sure it is the one we published. Since version 0.1.1, GitHub Actions builds the files from the tagged source, and each release comes with a build attestation and a list of every dependency (SBOM). You can also build NosyJackdaw from source with Rust; the first build compiles DuckDB and takes a while.

## How a study runs

A study moves through stages. Each stage writes a Parquet dataset to your data folder, and each one resumes where it stopped after a crash or a reboot, so a study of thousands of sites can run for days on a small machine.

**The stages of a NosyJackdaw study**

| Stage | Command | What it records |
| --- | --- | --- |
| Frame | frame build | The list of sites: from a file, an earlier job, the Common Crawl host graph, OpenStreetMap or a package registry API |
| DNS | dns run | SPF, DMARC, MX, NS and address records, with rate limits and retries |
| TLS | tls run | Certificate issuer, dates, names, protocol and chain checks, one handshake per site |
| Crawl | crawl run | Homepages and a few inner pages, fetched by ShoutingToad, with the HTML kept in a compressed store |
| History | history run | One past homepage a year from the Wayback Machine (experimental) |
| Classify | classify run | Each homepage sorted into a class by rules you write, rerun in seconds after every rule fix |
| Hand checks | handcheck | Seeded samples per class, judged by a person and scored against a pass mark |
| Analysis | analyze | Read-only SQL over any of the datasets |
| Report | report build | An HTML page with SVG charts, the CSV files and a plain-text summary |

A job file is plain TOML. This is the one behind the user guide's quick start, which checks the email security and certificates of ten sites:

```plaintext
id = "email-security-demo"
owner = "N&D Co."
question = "Do these sites publish SPF and DMARC records, and who issued their certificates?"
resource_class = "light"
uses_common_crawl = false
retention_days = 365
stages = ["frame", "dns", "tls"]
checks = ["spf", "dmarc", "tls"]

[frame]
source = "file"
path = "frames/sites.txt"

[schedule]
every = "monthly"
start = "2027-01-01"

[output]
dir = "results/email-security-demo"
formats = ["parquet", "csv", "html", "text"]
```

```bash
nosyjackdaw job run jobs/email-security-demo.toml --data-dir data
nosyjackdaw analyze query --data-dir data \
  --dataset tls=email-security-demo@2026-12-14/tls \
  --sql "SELECT issuer_org, count(*) AS sites FROM tls GROUP BY 1 ORDER BY 2 DESC"
```

A job with a schedule keeps its list of sites frozen after the first run and writes every later run as a dated wave beside the old ones, never over them, so a monthly tracker compares the same sites each month.

## Where the list of sites comes from

A study is only as good as its list of sites, which NosyJackdaw calls the frame. It can build one from five sources:

- A file, one site per line, with an optional label column that tells the classifier which classes to try for each site.
- An earlier job, to study the same sites again with different checks.
- The Common Crawl host graph, filtered by top-level domain and patterns, with random sampling for very large lists.
- OpenStreetMap, through the Overpass API: the websites of places such as shops or clinics in a country or region. When a query is too big, the area is cut into quarters until each part answers, and anything it still cannot fetch is listed, never silently dropped.
- A list API, such as a package registry, paged through a date or number range that is split in half whenever the API's result cap is reached.

In the user guide's demo run of 14 December 2026, the OpenStreetMap source listed 30 bakery and pastry websites in Luxembourg, and the list API source collected 386 homepage hosts of Rust crates first published on crates.io in the first week of December 2026, in 122 requests.

## Classes you can trust: rules plus hand checks

Many studies need to know what kind of business a site belongs to. NosyJackdaw sorts each crawled homepage into a class with regular expression rules: words that must be in the title, description or first heading, words that rule a class out, words that must also appear in the opening text, sibling classes to try first, and a check of the first 300 characters for parked and for-sale domains, which often keep a business-like title. Because the HTML is stored, fixing a rule and running it again takes seconds, with no new crawl.

Rules alone are not enough, so hand checks are part of the job. NosyJackdaw draws a seeded random sample from each class, you mark each site right or wrong in a spreadsheet, and it scores every class against a pass mark (22 of 25 by default). Later draws leave out every site already judged. Until every class passes, a gate holds the study before its analysis, and the queue shows the job as waiting on a human instead of letting it sit silently. Once it passes, the confirmed set drops every site a check judged wrong.

*The Classify tab: run the rules, then draw, score and apply hand checks.*

The repository ships the rules of our 2026 industries study as an example: 116 classes of local business with words in six languages. Run over that study's own ShoutingToad crawl files, NosyJackdaw gave the same class to every one of 14,978 homepages as the study's original script.

## Ask questions in SQL and build reports

Every dataset is a folder of Parquet files that any data tool can read. Inside NosyJackdaw, DuckDB runs your SQL over them under a memory limit (1 GB by default), spilling to disk beyond it. Since version 0.1.1 this works without an internet connection; 0.1.0 downloaded a DuckDB extension at the first query. Queries are read-only: a statement that writes files, attaches databases or reads files directly is refused, which matters when an AI agent writes the SQL.

A study file keeps the dataset bindings and queries together, so a new wave needs one command to analyse. A report file then turns the results into an HTML page with SVG charts and no scripts, the CSV files and a plain-text summary ready to paste into a message.

*The quick start's report: SPF, DMARC and certificate issuers of ten sites, collected on 14 December 2026.*

## Unattended jobs on a small machine

NosyJackdaw was built for our research laptop, which has 7.6 GB of memory. The queue starts jobs on their schedule and keeps the machine usable:

- One heavy job at a time, and only one job reading Common Crawl, so two downloads never share one internet line.
- A thermal guard that pauses heavy work when the machine runs hot and resumes it when it cools.
- A free-disk floor: a run is skipped when the data disk has under 40 GB free.
- Pause, resume and stop controls, a log per job, and systemd unit files with memory and CPU limits for Linux machines that run on their own.
- Jobs that wait on a person say so loudly, free their slot for other jobs and try again every hour.

*The Jobs tab: every job, its status, and the selected job's stages, gate and log.*

## An MCP server for AI agents

NosyJackdaw serves 13 tools over the Model Context Protocol, over stdio or over HTTP on the local machine with a bearer token of at least 32 characters. An agent can list jobs, write a new job from a template, start, pause and stop jobs, read their logs, preview frames, run read-only SQL, draw samples for hand checks and build reports. It cannot run shell commands, and every job it starts still obeys robots.txt and the queue's limits.

```json
{
  "mcpServers": {
    "nosyjackdaw": {
      "command": "/path/to/nosyjackdaw",
      "args": ["mcp", "--jobs-dir", "/path/to/research/jobs",
               "--state-dir", "/path/to/research/state",
               "--data-dir", "/path/to/research/data"]
    }
  }
}
```

## Research that stays polite

NosyJackdaw studies other people's websites, so it is built to be a polite visitor. robots.txt is always obeyed and there is no setting to switch that off. Requests to OpenStreetMap and list APIs name NosyJackdaw and link to its repository. Sites are crawled one after another, DNS and TLS checks have rate limits, busy servers get growing waits, and answers are cached so nothing is fetched twice. It never rotates addresses, disguises itself or tries to get past a bot check: a site that blocks it is recorded as blocked and left alone.

Website text can include personal data. If a study keeps page text, treat it under the data protection law that applies to you, keep it no longer than the job's retention period and publish figures, not pages.

## Frequently asked questions

**What is NosyJackdaw?**

NosyJackdaw is a free, open-source engine for studying thousands of websites at once. You describe a study as a job file, and it collects DNS records, TLS certificates, homepages and past captures, sorts sites into classes you check by hand, stores everything as Parquet and lets you ask questions in SQL. It has a command line, a desktop app and an MCP server for AI agents.

**Is NosyJackdaw free, and what is its licence?**

Yes. It is free and open source under the AGPL-3.0-or-later licence, with no account and no paid tier. You may use it for any purpose, including paid work. If you change it and let others use your changed version over a network, you must offer them its source.

**Which systems does NosyJackdaw run on?**

Version 0.1.1 has builds for 64-bit Windows 10 and 11 and for 64-bit x86 Linux with glibc 2.35 or newer, such as Ubuntu 22.04. Each is a zip or tarball with the command line and the desktop app, with nothing to install. It can also be built from source with Rust; the first build compiles DuckDB and takes a while.

**Do I need ShoutingToad to use NosyJackdaw?**

Only for crawls, history and link states. NosyJackdaw runs ShoutingToad, our open-source SEO spider, to fetch pages. Frames, DNS, TLS, classification of crawl files you already have, hand checks, analysis and reports work without it.

**Does NosyJackdaw respect robots.txt?**

Always. Crawls and archive fetches run through ShoutingToad, and NosyJackdaw never passes its option to ignore robots.txt. There is no setting to switch this off. It also never rotates addresses or tries to get past bot checks: a site that blocks it is recorded as blocked.

**How much memory does NosyJackdaw need?**

Little. Every stage streams rows to Parquet files in parts instead of holding a whole stage in memory, and the analysis runs in DuckDB under a memory limit of 1 GB by default, spilling to disk beyond it. We run our own studies on a laptop with 7.6 GB of memory.

**Is NosyJackdaw ready for production use?**

Version 0.1.1 is early development. It is what we use for our own studies, but the job file format and the command line may still change before 1.0, and the Wayback Machine history stage has not yet been tested against the live archive.

**Who built NosyJackdaw?**

N&D Co. built it for its own website research and publishes it on GitHub, so others can check our methods and run their own studies. It is written in Rust.

## More open-source work

Rust

By N&D Co., AGPL-3.0 licence

### [ShoutingToad](https://ndcompany.in/open-source/shoutingtoad)

A free, open-source SEO spider for Windows, macOS and Linux. It crawls your site like a search engine and audits every page against 484 checks, with reports you can hand to a client.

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
      "@id": "https://ndcompany.in/open-source/nosyjackdaw#webpage",
      "url": "https://ndcompany.in/open-source/nosyjackdaw",
      "name": "NosyJackdaw: open-source website research engine",
      "description": "NosyJackdaw is a free, open-source Rust engine for studying thousands of websites: DNS, TLS, crawls and hand-checked classes, stored as Parquet, asked in SQL.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/open-source/nosyjackdaw#breadcrumb"
      },
      "inLanguage": "en-IN",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/open-source/nosyjackdaw-16x9.png",
        "width": 1200,
        "height": 675
      },
      "mainEntity": {
        "@id": "https://ndcompany.in/open-source/nosyjackdaw#code"
      },
      "dateModified": "2026-12-26"
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://ndcompany.in/open-source/nosyjackdaw#code",
      "name": "NosyJackdaw",
      "description": "A free, open-source engine for studying thousands of websites at once. Describe a study as a job file, let it collect DNS, TLS, pages and archive history unattended, then ask questions of the results with SQL.",
      "abstract": "NosyJackdaw is a free, open-source engine for studying thousands of websites at once. You describe a study as a job file: which sites, which checks and how often. NosyJackdaw collects the data once, on one machine with little memory, stores it as Parquet files and lets you ask it as many questions as you like in SQL, from the command line, a desktop app or an AI agent over the Model Context Protocol (MCP). We built it at N&D Co. for the research behind our blog and our SEO services, after our own study scripts kept running into the same problems: memory, flaky networks, studies that waited silently on a person, and classes nobody had checked. It is written in Rust, with DuckDB built in for the analysis, and it uses ShoutingToad, our open-source SEO spider, as its crawler. Version 0.1.1 is early development: the job file format and the command line may still change before 1.0. It runs on Windows and Linux and is licensed under the AGPL-3.0.",
      "url": "https://ndcompany.in/open-source/nosyjackdaw",
      "codeRepository": "https://github.com/NDcompany/NosyJackdaw",
      "programmingLanguage": "Rust",
      "license": "https://github.com/NDcompany/NosyJackdaw/blob/main/LICENSE",
      "version": "v0.1.1",
      "dateCreated": "2026-12-03",
      "image": [
        "https://ndcompany.in/assets/images/open-source/nosyjackdaw-v1.webp",
        "https://ndcompany.in/assets/images/open-source/nosyjackdaw-classify.webp",
        "https://ndcompany.in/assets/images/open-source/nosyjackdaw-report.webp",
        "https://ndcompany.in/assets/images/open-source/nosyjackdaw-jobs.webp"
      ],
      "author": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "sameAs": [
        "https://github.com/NDcompany/NosyJackdaw",
        "https://github.com/NDcompany/NosyJackdaw/wiki"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ndcompany.in/open-source/nosyjackdaw#breadcrumb",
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
          "name": "NosyJackdaw"
        }
      ]
    }
  ]
}
```
