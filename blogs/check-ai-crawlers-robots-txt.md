---
title: "Check Which AI Crawlers Your robots.txt Allows | N&D Co."
description: "How to check which AI crawlers your robots.txt lets in, from GPTBot to ChatGPT search, with the rule behind each and our own file as the example."
url: "https://ndcompany.in/blogs/check-ai-crawlers-robots-txt"
type: "BlogPosting"
author: "Nakshatra Ranjan Saha"
published: "2026-12-18T00:00:00+05:30"
modified: "2026-12-18T00:00:00+05:30"
image: "https://ndcompany.in/assets/blog/check-ai-crawlers-robots-txt-16x9.png"
---

[SEO](https://ndcompany.in/blogs/topic/seo) · Guide

# How to check which AI crawlers your robots.txt lets in

A robots.txt file is a plain text file that asks crawlers which pages they may fetch. How to check, bot by bot, which AI crawlers yours lets in and which rule decides each one, with our own file as the worked example.

By [Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha), Founder, CEO & Managing Director

Published 18 December 2026

10 min read

![Illustration of a robots.txt page under a magnifying glass beside a gate of two posts: three small robots marked with teal ticks pass along a dotted teal line, and two marked with coral crosses are stopped by a coral bar](data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201600%20900'%3e%3cdefs%3e%3cg%20id='r'%3e%3cpath%20d='M60%200v-34'%20stroke='%233f3d56'%20stroke-width='8'/%3e%3ccircle%20cx='60'%20cy='-40'%20r='12'%20fill='%23e9c46a'/%3e%3crect%20width='120'%20height='100'%20rx='24'%20fill='%233f3d56'/%3e%3ccircle%20cx='38'%20cy='50'%20r='13'%20fill='%23ffffff'/%3e%3ccircle%20cx='82'%20cy='50'%20r='13'%20fill='%23ffffff'/%3e%3crect%20x='14'%20y='112'%20width='92'%20height='84'%20rx='18'%20fill='%23cccccc'/%3e%3c/g%3e%3c/defs%3e%3cpath%20d='M80%20812h1440'%20stroke='%23e6e6e6'%20stroke-width='4'%20fill='none'/%3e%3crect%20x='110'%20y='140'%20width='400'%20height='560'%20rx='22'%20fill='%23f2f2f2'%20stroke='%23d6d6e3'%20stroke-width='4'/%3e%3crect%20x='150'%20y='185'%20width='220'%20height='28'%20rx='14'%20fill='%233f3d56'/%3e%3cg%20fill='%23cccccc'%3e%3crect%20x='150'%20y='250'%20width='300'%20height='16'%20rx='8'/%3e%3crect%20x='150'%20y='290'%20width='240'%20height='16'%20rx='8'/%3e%3crect%20x='150'%20y='410'%20width='280'%20height='16'%20rx='8'/%3e%3crect%20x='150'%20y='450'%20width='200'%20height='16'%20rx='8'/%3e%3crect%20x='150'%20y='570'%20width='260'%20height='16'%20rx='8'/%3e%3c/g%3e%3crect%20x='150'%20y='330'%20width='210'%20height='18'%20rx='9'%20fill='%232a9d8f'/%3e%3crect%20x='150'%20y='610'%20width='180'%20height='18'%20rx='9'%20fill='%23e76f51'/%3e%3ccircle%20cx='440'%20cy='620'%20r='90'%20fill='none'%20stroke='%233f3d56'%20stroke-width='14'/%3e%3cpath%20d='M505%20685l80%2080'%20stroke='%233f3d56'%20stroke-width='22'%20stroke-linecap='round'/%3e%3crect%20x='930'%20y='170'%20width='26'%20height='642'%20rx='8'%20fill='%233f3d56'/%3e%3crect%20x='1040'%20y='170'%20width='26'%20height='642'%20rx='8'%20fill='%233f3d56'/%3e%3cpath%20d='M790%20330h420'%20stroke='%232a9d8f'%20stroke-width='10'%20stroke-linecap='round'%20stroke-dasharray='4%2026'/%3e%3cpath%20d='M1196%20312l22%2018-22%2018'%20stroke='%232a9d8f'%20stroke-width='10'%20fill='none'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3crect%20x='900'%20y='600'%20width='196'%20height='30'%20rx='15'%20fill='%23e76f51'/%3e%3cuse%20href='%23r'%20x='660'%20y='260'/%3e%3cuse%20href='%23r'%20x='1150'%20y='260'/%3e%3cuse%20href='%23r'%20x='1340'%20y='260'/%3e%3cuse%20href='%23r'%20x='640'%20y='560'/%3e%3cuse%20href='%23r'%20x='780'%20y='560'/%3e%3cg%20fill='%232a9d8f'%3e%3ccircle%20cx='1210'%20cy='150'%20r='28'/%3e%3ccircle%20cx='1400'%20cy='150'%20r='28'/%3e%3ccircle%20cx='720'%20cy='150'%20r='28'/%3e%3c/g%3e%3cg%20fill='none'%20stroke='%23ffffff'%20stroke-width='7'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M1197%20150l9%2010%2017-19M1387%20150l9%2010%2017-19M707%20150l9%2010%2017-19'/%3e%3c/g%3e%3cg%20fill='%23e76f51'%3e%3ccircle%20cx='700'%20cy='450'%20r='28'/%3e%3ccircle%20cx='840'%20cy='450'%20r='28'/%3e%3c/g%3e%3cpath%20d='M689%20439l22%2022M711%20439l-22%2022M829%20439l22%2022M851%20439l-22%2022'%20stroke='%23ffffff'%20stroke-width='7'%20stroke-linecap='round'/%3e%3c/svg%3e)

To check which AI crawlers your robots.txt lets in, open yourdomain.com/robots.txt, copy the whole file and test it crawler by crawler: for each bot, find the group of rules that names it, or the `*` group if none does, and read the rule that matches the page. A robots.txt file is a plain text file at the root of a site that asks crawlers which pages they may fetch. We ran this check on our own file, ndcompany.in/robots.txt, on 1 December 2026: 2 of 8 training crawlers were blocked and all 3 AI search crawlers were allowed.

Key takeaways

- A crawler obeys only the group that names it. If no group names it, it obeys the `*` group. The two are never mixed.
- AI companies run separate bots for training, for AI search and for pages a person asks about. Blocking one does not block the others.
- In our study of 4,564 small business sites, 68% of the sites that blocked an AI crawler did it through Cloudflare's managed file, not by their own choice.
- robots.txt is a request. It works only on crawlers that choose to follow it.

This guide is for owners and marketers who want to know what their file says to AI bots before they change it. It explains how a crawler reads the file, then walks through the check with our free [AI crawler checker](https://ndcompany.in/tools/ai-crawler-checker), using our own file as the worked example. If you would rather read what thousands of other small businesses do, our [study of robots.txt on 4,564 small business websites](https://ndcompany.in/blogs/ai-crawler-blocking-study) has the numbers.

## How robots.txt decides for each crawler

A robots.txt file is made of groups. Each group starts with one or more `User-agent` lines that name crawlers, followed by `Allow` and `Disallow` rules for paths. The standard is RFC 9309, published by the IETF in September 2022. According to [RFC 9309, section 2.2.1](https://www.rfc-editor.org/rfc/rfc9309#section-2.2.1), a crawler looks for the group that names it and falls back to the `*` group only when there is none:

> "If no matching group exists, crawlers MUST obey the group with a user-agent line with the "*" value, if present."
>
> IETF, RFC 9309, [Robots Exclusion Protocol, section 2.2.1](https://www.rfc-editor.org/rfc/rfc9309#section-2.2.1).

This is the rule people miss most. A group for GPTBot replaces the `*` group for GPTBot completely, so anything you put only in the `*` group no longer applies to it. Within the group, the most specific rule wins: the standard says the longest matching path is used, and an `Allow` beats a `Disallow` of the same length.

The standard is just as clear about what the file cannot do. According to [the introduction to RFC 9309](https://www.rfc-editor.org/rfc/rfc9309#section-1), the file is a set of requests:

> "These rules are not a form of access authorization."
>
> IETF, RFC 9309, [Robots Exclusion Protocol, section 1](https://www.rfc-editor.org/rfc/rfc9309#section-1).

So a bot that ignores robots.txt can still read your pages. To stop it you need a firewall rule at your host or CDN, which is a different job from the one this guide covers.

## The three kinds of AI crawler

Most AI companies now publish separate names for separate jobs, and each name gets its own answer from your file. The table sorts the ones our checker tests by what their owners say they do.

**Kinds of AI crawler, from each company's own crawler page (read 1 December 2026)**

| Kind | Names | What blocking it does |
| --- | --- | --- |
| Training | GPTBot, ClaudeBot, meta-externalagent, Amazonbot, CCBot, Bytespider | Asks the company not to use your pages to train its models |
| Training control tokens | Google-Extended, Applebot-Extended | Not crawlers: Google and Apple read these names to decide on AI use of pages their normal crawlers fetched |
| AI search | OAI-SearchBot, Claude-SearchBot, PerplexityBot | Keeps your pages out of that company's AI search answers |
| User fetch | ChatGPT-User, Claude-User, Perplexity-User | Asks the bot not to open your page when a person asks about it; not all of them follow it |

OpenAI is the clearest example of the split. According to [OpenAI's page on its crawlers](https://developers.openai.com/api/docs/bots), a site that blocks OAI-SearchBot "will not be shown in ChatGPT search answers, though can still appear as navigational links", and blocking GPTBot only says your content should not be used for training. The same page says ChatGPT-User acts for a person, so "robots.txt rules may not apply". Anthropic's page goes the other way: according to [Anthropic's crawler help article](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), its bots, Claude-User included, honour robots.txt, and blocking Claude-SearchBot "may reduce your site's visibility" in Claude's search results.

Google-Extended is easy to misread, because it carries Google's name. It is not a crawler at all. Google's [list of its common crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) says Google-Extended has no user agent string of its own and that its robots.txt token "is used in a control capacity". Googlebot does the fetching either way, so a rule for Google-Extended never changes what Google Search can crawl.

## How to check your robots.txt for AI crawlers, step by step

The manual method works for any file, and the checker does the same steps for you:

1. Open yourdomain.com/robots.txt in a browser. If you get a 404 page, you have no file, and every crawler that follows the standard may read every page.
2. Copy the whole file, including the comments at the top. Cloudflare and website builders mark their own blocks there.
3. For each crawler you care about, find the group whose `User-agent` line names it. Names are matched without regard to case.
4. If no group names it, use the `User-agent: *` group. If there is none, the crawler is allowed everywhere.
5. In that group, find the longest `Allow` or `Disallow` path that matches the page you want to test, such as `/` for the homepage or `/blog/` for your posts.
6. Write down the answer and the rule that decided it, so you can see later why a bot is in or out.

With our [AI crawler checker](https://ndcompany.in/tools/ai-crawler-checker), steps 3 to 6 happen as you paste. It runs in your browser, so it can test a draft file before you upload it, and nothing you paste leaves your device. Browsers do not let one site read another site's files, which is why you paste the text instead of typing an address. The two screenshots in this section come from a real run of the tool on our own file.

*Steps 2 to 5 in the checker. Paste the whole file (1) and leave the path as a slash to test the homepage, or type a path such as /blog/ (2). The answer appears as soon as you paste.*

## What the check found on our own site

Our file has three groups. The `*` group allows everything and adds a Content-Signal line, a newer directive from contentsignals.org that states how pages may be used: search and AI answers yes, model training no. The second group names seven AI bots and repeats the same lines. The third blocks CCBot and Bytespider.

```plaintext
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Google-Extended
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

User-agent: CCBot
User-agent: Bytespider
Disallow: /
```

Pasted into the checker, it gave this summary: "Google and Bing can read /. 2 of 8 training crawlers and 0 of 3 AI search crawlers are blocked." It also listed the Content-Signal lines it found, once for each group.

*Our own robots.txt in the AI crawler checker, 1 December 2026. The summary (1) counts the blocked crawlers, the rule column (2) says which group each crawler followed, CCBot (3) is blocked by its own Disallow rule, and the tool lists the Content-Signal lines it found (4).*

The rule column is the useful part. GPTBot, ClaudeBot and OAI-SearchBot follow their named group. Claude-SearchBot, Applebot-Extended, meta-externalagent, Amazonbot and Perplexity-User are not named anywhere, so they fall back to `*` and are allowed. That is why the Content-Signal line sits in both allowed groups: a bot that reads the named group never sees the `*` group, so a line written only there would not reach it. It is an easy thing to break when someone adds a new bot to the named group months later.

We block CCBot and Bytespider on purpose. CCBot builds Common Crawl's public archive, which is widely used as AI training data, and ByteDance publishes no page about AI training or robots.txt for Bytespider, so we cannot tell what it does with our pages. Everything else is allowed, because we want to appear in AI search answers. Our post on how to [optimize content for LLMs](https://ndcompany.in/blogs/optimize-content-for-llms) explains why.

### Rules you did not write

If the check shows blocks you never asked for, look at the top of the file. Cloudflare can add a block marked "BEGIN Cloudflare Managed content" when its AI crawler settings ask for it, and website builders write files of their own. In our study, 105 of the 154 small business sites that blocked an AI crawler (68%) used Cloudflare's managed file, according to [our robots.txt study of 4,564 sites](https://ndcompany.in/blogs/ai-crawler-blocking-study). Change those rules in the Cloudflare dashboard, not by editing the file, or the next sync puts them back.

## Allow vs block: which AI crawlers to keep

There is no single right answer, but the choice is easier once training and search are separate. This is how we would set it for a small business that wants customers to find it:

**Allow vs block for each kind of AI crawler, our suggestion for a small business site**

| Kind | Allow if | Block if |
| --- | --- | --- |
| AI search | You want to be named and linked in AI answers | You never want AI tools to quote your pages |
| User fetch | Customers ask AI tools about you | Pages are private or paid (use a login instead) |
| Training | You are fine with models learning from public pages | You object to training on your content |
| Search engines | Always, for a public site | Only for pages that should never be found |

To block training and keep search, name the training bots in their own group and leave the search bots alone:

```plaintext
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: meta-externalagent
User-agent: CCBot
Disallow: /

User-agent: *
Allow: /
```

Paste the new version into the checker before you upload it, and test a few paths as well as `/`. Then check the live file once more after publishing. Crawlers cache robots.txt: RFC 9309 says no more than 24 hours unless the file is unreachable, and OpenAI says its search systems take about 24 hours to adjust.

If you are reviewing a whole site rather than one file, our [technical SEO checklist](https://ndcompany.in/blogs/technical-seo-checklist) covers robots.txt alongside sitemaps and canonical tags, and our guide to [checking redirect chains](https://ndcompany.in/blogs/check-redirect-chains) covers the next thing a crawler meets. If you would rather hand it over, our [SEO service](https://ndcompany.in/services/seo-services) includes a robots.txt review, and our [website design and development service](https://ndcompany.in/services/website-design-development) sets the file up on new sites.

## Questions people ask

### Do AI bots respect robots.txt?

The major training and search crawlers say they do: OpenAI, Anthropic, Google and Perplexity all publish their tokens and how to block them. Some user-triggered fetchers may not, by their own pages. robots.txt is a request, so a bot that ignores it needs a firewall rule instead.

### Does blocking Google-Extended hurt my Google rankings?

No. Google-Extended is a control token, not a crawler, and Googlebot still fetches your pages for Search. Blocking it asks Google not to use those pages for Gemini training and grounding. Only rules for Googlebot change what Google Search can crawl.

### Why does my robots.txt block AI bots I never set up?

Your CDN, host or website builder may have written those rules. Cloudflare adds a marked block when its AI crawler settings ask for it. In our study of 4,564 small business sites, that managed block caused most of the AI blocks we found.

### How long does a robots.txt change take to apply?

Up to about a day. The standard asks crawlers not to use a cached copy for more than 24 hours, and OpenAI says its search systems take about 24 hours to adjust after a change. Check the live file after publishing, then give it a day.

### Can I test a robots.txt before I publish it?

Yes. Paste the draft into the AI crawler checker and test the paths that matter, such as / and your blog folder. It reads the text in your browser, so you can try several versions and see which rule decides each crawler before anything goes live.

## Our methodology

We copied the live robots.txt from https://ndcompany.in/robots.txt on 1 December 2026, checked it was the same file as in our site's code, and pasted it into the AI crawler checker in Chrome on Windows, testing the path `/`. The checker covers 16 user agents: 8 training names, 3 AI search crawlers, 3 user fetchers and Googlebot and Bingbot for comparison. Quotes come from RFC 9309, OpenAI's and Anthropic's crawler pages and Google's crawler list, all read on 1 December 2026.

### Limitations of this guide

A robots.txt check tells you what the file asks, not what any bot does. It cannot see firewall rules, bot blocking at a CDN, or `noindex` tags on pages. New AI crawlers appear every few months and companies rename them, so a list that is complete today will miss one later. Our file is also simple, and a large site with many path rules needs more paths tested.

- [AI search](https://ndcompany.in/tags/ai-search)
- [Technical SEO](https://ndcompany.in/tags/technical-seo)

## Share this post

- [Share on X](https://twitter.com/intent/tweet?text=How%20to%20check%20which%20AI%20crawlers%20your%20robots.txt%20lets%20in&url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt&via=NDCoofficial)
- [Share on Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt)
- [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt)
- [Share on WhatsApp](https://wa.me/?text=How%20to%20check%20which%20AI%20crawlers%20your%20robots.txt%20lets%20in%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt)
- [Share on Telegram](https://t.me/share/url?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt&text=How%20to%20check%20which%20AI%20crawlers%20your%20robots.txt%20lets%20in)
- [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt&title=How%20to%20check%20which%20AI%20crawlers%20your%20robots.txt%20lets%20in)
- [Share on Threads](https://www.threads.net/intent/post?text=How%20to%20check%20which%20AI%20crawlers%20your%20robots.txt%20lets%20in%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt)
- [Share on Bluesky](https://bsky.app/intent/compose?text=How%20to%20check%20which%20AI%20crawlers%20your%20robots.txt%20lets%20in%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt)
- [Share on Pinterest](https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt&media=https%3A%2F%2Fndcompany.in%2Fassets%2Fblog%2Fcheck-ai-crawlers-robots-txt-16x9.png&description=How%20to%20check%20which%20AI%20crawlers%20your%20robots.txt%20lets%20in)
- [Share by email](mailto:?subject=How%20to%20check%20which%20AI%20crawlers%20your%20robots.txt%20lets%20in&body=How%20to%20check%20which%20AI%20crawlers%20your%20robots.txt%20lets%20in%2C%20from%20GPTBot%20to%20ChatGPT%20search%2C%20with%20the%20rule%20behind%20each%20and%20our%20own%20file%20as%20the%20example.%0A%0Ahttps%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-ai-crawlers-robots-txt)

![Nakshatra Ranjan Saha, founder of N&D Co.](https://ndcompany.in/assets/images/team/nakshatra-ranjan-saha-head-112.webp)

[Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha)

Founder, CEO & Managing Director of N&D Co., a brand and growth agency in Barrackpore, Kolkata. Nakshatra has more than 5 years of freelance experience in code and writing, since January 2021, has worked in SEO since July 2025 and writes our guides on SEO, websites and branding.

Our monthly newsletter

One email a month: our newest study, new guides and free tools. Unsubscribe any time.

## Keep reading

SEO

Guide · 4 Dec 2026

### [SEO for React and single-page apps: how our React site scores 100](https://ndcompany.in/blogs/react-seo-single-page-apps)

Our site is a client-rendered React app that scores 100 on Lighthouse. How we send crawlable HTML for every page, when a plain single-page app is fine, and what React, Next.js, Vue and Angular sites score on real phones.

Read the guide

SEO

Insight · 14 Nov 2026

### [How many small business websites block AI crawlers? A study of 4,564 sites](https://ndcompany.in/blogs/ai-crawler-blocking-study)

Blocking AI crawlers is rare among small businesses: only 3 in 100 websites that let Google in block one, and two thirds of those blocks are the managed robots.txt from one Cloudflare setting. ChatGPT search is blocked by 3 in 1,000.

Read the post

SEO

Guide · 2 Dec 2026

### [Shopify and AI search: llms.txt, ChatGPT shopping and what store owners can do](https://ndcompany.in/blogs/shopify-ai-search)

A Shopify store needs no llms.txt work to show up in AI search: Shopify serves the file already, and Shopify Catalog is the route products take into ChatGPT, Gemini and Copilot. What to change and how to measure AI visits.

Read the guide

[More on SEO](https://ndcompany.in/blogs/topic/seo)

## How we can help

If you would rather have this handled for you, these are the services that cover it.

![Google logo](https://ndcompany.in/assets/brands/google.svg)

![Google Analytics logo](https://ndcompany.in/assets/brands/googleAnalytics.svg)

![Semrush logo](https://ndcompany.in/assets/brands/semrush.svg)

### [SEO Services](https://ndcompany.in/services/seo-services)

A technical audit, keyword research, on-page fixes, content and link building, with a report on what changed each month.

Learn more

![WordPress logo](https://ndcompany.in/assets/brands/wordpress.svg)

![Shopify logo](https://ndcompany.in/assets/brands/shopify.svg)

![React logo](https://ndcompany.in/assets/brands/react.svg)

### [Website Design & Development](https://ndcompany.in/services/website-design-development)

Business websites, WordPress builds and landing pages, designed for phones first and set up for search before launch.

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
      "@id": "https://ndcompany.in/blogs/check-ai-crawlers-robots-txt#article",
      "headline": "How to check which AI crawlers your robots.txt lets in",
      "description": "How to check which AI crawlers your robots.txt lets in, from GPTBot to ChatGPT search, with the rule behind each and our own file as the example.",
      "image": [
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/check-ai-crawlers-robots-txt-16x9.png",
          "width": 1200,
          "height": 675
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/check-ai-crawlers-robots-txt-4x3.png",
          "width": 1200,
          "height": 900
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/check-ai-crawlers-robots-txt-1x1.png",
          "width": 1200,
          "height": 1200
        }
      ],
      "datePublished": "2026-12-18T00:00:00+05:30",
      "dateModified": "2026-12-18T00:00:00+05:30",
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
        "@id": "https://ndcompany.in/blogs/check-ai-crawlers-robots-txt#webpage"
      },
      "isPartOf": {
        "@id": "https://ndcompany.in/blogs#blog"
      },
      "articleSection": "SEO",
      "keywords": "AI search, Technical SEO",
      "genre": "Guide",
      "wordCount": 2143,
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
      "@id": "https://ndcompany.in/blogs/check-ai-crawlers-robots-txt#webpage",
      "url": "https://ndcompany.in/blogs/check-ai-crawlers-robots-txt",
      "name": "Check Which AI Crawlers Your robots.txt Allows | N&D Co.",
      "description": "How to check which AI crawlers your robots.txt lets in, from GPTBot to ChatGPT search, with the rule behind each and our own file as the example.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/blogs/check-ai-crawlers-robots-txt#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/blog/check-ai-crawlers-robots-txt-16x9.png",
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
      "@id": "https://ndcompany.in/blogs/check-ai-crawlers-robots-txt#breadcrumb",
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
          "name": "SEO",
          "item": "https://ndcompany.in/blogs/topic/seo"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Check AI crawlers"
        }
      ]
    }
  ]
}
```
